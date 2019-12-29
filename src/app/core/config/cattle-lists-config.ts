import { DatePipe, DecimalPipe } from '@angular/common'

export const cattleToolbarButtons = [
  {
    'name': 'add',
    'icon': 'icon-plus',
    'action': 'new',
    'tooltip': 'Adicionar',
    'disabled': true,
  },
  {
    'name': 'edit',
    'icon': 'icon-mode_edit',
    'action': 'logSelection',
    'tooltip': 'Editar',
    'disabled': false,
  },
  {
    'name': 'delete',
    'icon': 'icon-delete',
    'action': 'logSelection',
    'tooltip': 'Deletar',
    'disabled': true,
  },
  {
    'name': 'download',
    'icon': 'icon-cloud_download',
    'action': 'exportAsExcel',
    'tooltip': 'Exportar para Excel'
  }
]

export const siresToolbarButtons = [
  {
    'name': 'add',
    'icon': 'icon-plus',
    'action': 'new',
    'tooltip': 'Adicionar'
  },
  {
    'name': 'edit',
    'icon': 'icon-mode_edit',
    'action': 'logSelection',
    'tooltip': 'Editar',
    'disabled': true,
  },
  {
    'name': 'delete',
    'icon': 'icon-delete',
    'action': 'logSelection',
    'tooltip': 'Deletar',
    'disabled': true,
  },
  {
    'name': 'download',
    'icon': 'icon-cloud_download',
    'action': 'exportAsExcel',
    'tooltip': 'Exportar para Excel'
  }
]

export const cattleColumns = [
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
]

export const siresColumns = [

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
]
