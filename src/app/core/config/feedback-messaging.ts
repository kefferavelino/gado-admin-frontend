export const feedbackMessages = {
  cattle: {
    delete: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente apagar o registro? Não da pra desfazer a cagada depois, hein!`,
      },
      success: {
        title: `Boa!`,
        message: () => `Animal deletado com sucesso`,
      },
      error: {
        title: `Deu cagada!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },

    save: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente salvar o registro? Não da pra desfazer a cagada depois, hein!`,
      },
      success: {
        title: `Boa!`,
        message: (animal: any) => `${animal.handlingId} atualizado com sucesso`,
      },
      error: {
        title: `Deu cagada!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },
  },

  events: {
    delete: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente apagar o manejo? Não da pra desfazer a cagada depois, hein!`,
      },
      success: {
        title: `Boa!`,
        message: () => `Manejo deletado com sucesso`,
      },
      error: {
        title: `Xiii, cagada!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },

    save: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente salvar o manejo? Olha lá, hein!`,
      },
      success: {
        title: `Boa!`,
        message: (event: any) => `Manejo do dia ${event.date} atualizado com sucesso`,
      },
      error: {
        title: `Deu cagada!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },
  },

  transactions: {
    delete: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente apagar a transação? Ta querendo dar balão na receita, né?!`,
      },
      success: {
        title: `Boa!`,
        message: () => `Transação deletada com sucesso`,
      },
      error: {
        title: `Ai ai ai, deu mierda!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },

    save: {
      confirm: {
        title: `Confirmação`,
        message: () => `Deseja realmente salvar a transação? Os números estão certos aí, ou quer coferir antes?`,
      },
      success: {
        title: `Boa!`,
        message: (event: any) => `Transação do dia ${event.date} atualizada com sucesso`,
      },
      error: {
        title: `Não deu bom, não!`,
        message: (err: any) => `Erro: ${err?.error?.message}`,
      },
    },
  }
}
