import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const { customerId, action } = await req.json();

    if (!customerId) {
      return NextResponse.json(
        { error: 'Customer ID ausente' },
        { status: 400 }
      );
    }

    if (action === 'portal') {
      // Criar sessão do portal de gerenciamento
      const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: `${req.headers.get('origin')}/settings`,
      });

      return NextResponse.json({ url: session.url });
    }

    if (action === 'cancel') {
      // Buscar assinaturas ativas do cliente
      const subscriptions = await stripe.subscriptions.list({
        customer: customerId,
        status: 'active',
        limit: 1,
      });

      if (subscriptions.data.length === 0) {
        return NextResponse.json(
          { error: 'Nenhuma assinatura ativa encontrada' },
          { status: 404 }
        );
      }

      // Cancelar assinatura no final do período
      const subscription = await stripe.subscriptions.update(
        subscriptions.data[0].id,
        {
          cancel_at_period_end: true,
        }
      );

      return NextResponse.json({ 
        success: true,
        cancelAt: subscription.cancel_at,
      });
    }

    return NextResponse.json(
      { error: 'Ação inválida' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('Erro ao gerenciar assinatura:', error);
    return NextResponse.json(
      { error: error.message || 'Erro ao gerenciar assinatura' },
      { status: 500 }
    );
  }
}
