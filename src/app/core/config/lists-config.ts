import { DatePipe, DecimalPipe, CurrencyPipe } from '@angular/common'


export const columns = {
  cattle: [
    {
      'header': 'Manejo',
      'value': 'handlingId',

    },
    {
      'header': 'Sexo',
      'value': 'sex',
      'small-hide': true
    },
    {
      'header': 'Nascimento',
      'value': 'birth',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Idade',
      'value': 'age',
      'small-hide': true,
      'pipe': DecimalPipe,
      'pipeArgs': ['1.1-2'],
    },
    {
      'header': 'Raça',
      'value': 'breed'
    },
    {
      'header': 'Classe',
      'value': 'class',
      'small-hide': true
    },
    {
      'header': 'Lote',
      'value': 'lot',
      'small-hide': true
    },
  ],
  sires: [

    {
      'header': 'Manejo',
      'value': 'handlingId'
    },
    {
      'header': 'Nome',
      'value': 'name'
    },
    {
      'header': 'Raça',
      'value': 'breed'
    },
    {
      'header': 'Nascimento',
      'value': 'birth',
      'small-hide': true,
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Criador',
      'value': 'breeder',
      'small-hide': true
    },
    {
      'header': 'Observações',
      'value': 'obs',
      'small-hide': true
    }
  ],

  mounts: [
    {
      'header': 'Data',
      'value': 'date',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Matriz',
      'value': 'dam.name'
    },
    {
      'header': 'Reprodutor',
      'value': 'sire.name'
    },
    {
      'header': 'Tipo',
      'value': 'type',
      'small-hide': true
    },
    {
      'header': 'Prenha?',
      'value': 'confirmed',
      'small-hide': true
    },
  ],

  calvings: [
    {
      'header': 'Data',
      'value': 'date',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Matriz',
      'value': 'dam.name'
    },
    {
      'header': 'Reprodutor',
      'value': 'sire.name',
      'small-hide': true
    },
    {
      'header': 'Bezerro',
      'value': 'calf.name'
    }
  ],

  weanings: [
    {
      'header': 'Data',
      'value': 'date',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Bezerro',
      'value': 'calf.name'
    },
    {
      'header': 'Matriz',
      'value': 'dam.name'
    }

  ],

  deaths : [
    {
      'header': 'Animal',
      'value': 'dead.name'
    },
    {
      'header': 'Data',
      'value': 'date',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Cause',
      'value': 'cause'
    },
    {
      'header': 'Idade',
      'value': 'age',
      'pipe': DecimalPipe,
      'pipeArgs': ['1.2-2'],
    },
  ],

  transactions: [
    {
      'header': 'Data',
      'value': 'date',
      'pipe': DatePipe,
      'pipeArgs': ['dd/MM/yyyy'],
    },
    {
      'header': 'Contraparte',
      'value': 'counterpart'
    },
    {
      'header': 'Lote',
      'value': 'lotSize',
      'small-hide': true
    },
    {
      'header': 'Total',
      'value': 'total',
      'pipe': CurrencyPipe,
      'pipeArgs': ['BRL']
    },
  ]

}

export const toolbarButtons = {
  cattle: [
    {
      'name': 'add',
      'icon': 'plus',
      'action': 'new',
      'tooltip': 'Adicionar',
    },
    {
      'name': 'edit',
      'icon': 'mode_edit',
      'action': 'editMultiple',
      'tooltip': 'Editar',
    },
    {
      'name': 'delete',
      'icon': 'delete',
      'action': 'deleteMultiple',
      'tooltip': 'Deletar',
      'disabled': true,
    },
    {
      'name': 'download',
      'icon': 'cloud_download',
      'action': 'exportAsExcel',
      'tooltip': 'Exportar para Excel'
    }
  ],

  sires: [
    {
      'name': 'add',
      'icon': 'plus',
      'action': 'new',
      'tooltip': 'Adicionar'
    },
    // {
    //   'name': 'edit',
    //   'icon': 'mode_edit',
    //   'action': 'logSelection',
    //   'tooltip': 'Editar',
    //   'disabled': true,
    // },
    // {
    //   'name': 'delete',
    //   'icon': 'delete',
    //   'action': 'logSelection',
    //   'tooltip': 'Deletar',
    //   'disabled': true,
    // },
    {
      'name': 'download',
      'icon': 'cloud_download',
      'action': 'exportAsExcel',
      'tooltip': 'Exportar para Excel'
    }
  ],
  events: [
    {
      'name': 'add',
      'icon': 'plus',
      'action': 'new',
      'tooltip': 'Adicionar'
    },
    {
      'name': 'add-multiple',
      'icon': 'add_multiple',
      'action': 'addMultiple',
      'tooltip': 'Adicionar',
    },
    {
      'name': 'edit',
      'icon': 'mode_edit',
      'action': 'logSelection',
      'tooltip': 'Editar',
      'disabled': true,
    },
    {
      'name': 'delete',
      'icon': 'delete',
      'action': 'deleteMultiple',
      'tooltip': 'Deletar',
      'disabled': true,
    },
    {
      'name': 'download',
      'icon': 'cloud_download',
      'action': 'exportAsExcel',
      'tooltip': 'Exportar para Excel'
    }
  ],
  transactions: [
    {
      'name': 'add',
      'icon': 'plus',
      'action': 'new',
      'tooltip': 'Adicionar'
    },
    {
      'name': 'edit',
      'icon': 'mode_edit',
      'action': 'logSelection',
      'tooltip': 'Editar'
    },
    {
      'name': 'delete',
      'icon': 'delete',
      'action': 'logSelection',
      'tooltip': 'Deletar'
    },
    {
      'name': 'download',
      'icon': 'cloud_download',
      'action': 'exportAsExcel',
      'tooltip': 'Exportar para Excel'
    }
  ],
}

export const listParams = {
  active: {
    dbList : 'cattle',
    sortBy: 'birth',
    opts: {limit: 20, reverse: false, initialFilter: {fieldPath:'active', opStr:'', value:true}},
    navDetailPath: 'cattle/animal-detail/'
  },
  inactive: {
    dbList : 'cattle',
    sortBy: 'birth',
    opts: {limit: 20, reverse: false},
    navDetailPath: 'cattle/animal-detail/'
  },
  sires: {
    dbList : 'sires',
    sortBy: '-birth',
    opts: {limit: 20, direction: 'asc'},
    navDetailPath: 'cattle/sire-detail/'
  },
  mounts: {
    dbList : 'mounts',
    sortBy: 'date',
    opts: {limit: 20, direction: 'desc'},
    navDetailPath: 'events/mount-detail/'
  },
  calvings: {
    dbList : 'calvings',
    sortBy: 'date calf.handlingId',
    opts: {limit: 20, direction: 'desc'},
    navDetailPath: 'events/calving-detail/'
  },
  weanings: {
    dbList : 'weanings',
    sortBy: 'date',
    opts: {limit: 20, direction: 'desc'},
    navDetailPath: 'events/weaning-detail/'
  },
  deaths: {
    dbList : 'deaths',
    sortBy: 'date',
    opts: {limit: 20, direction: 'desc'},
    navDetailPath: 'events/death-detail/'
  },
  transactions: {
    dbList : 'transactions',
    sortBy: '-date',
    opts: {limit: 20, reverse:false},
    navDetailPath: 'transactions/transaction-detail/'
  },


}
