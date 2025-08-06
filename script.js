let localStorage = window.localStorage
let tarefas = []
if (localStorage.getItem('tarefas')) {
  tarefas = JSON.parse(localStorage.getItem('tarefas'))
}

function verificarTarefa() {
  if (tarefas.length === 0) {
    const lista = document.getElementById('lista')
    lista.innerHTML = '<li>Nenhuma tarefa encontrada</li>'
  } else {
    mostrar()
  }
}

window.onload = verificarTarefa

function adicionar(event) {
  event.preventDefault()
  const titulo = document.getElementById('titulo').value
  const descricao = document.getElementById('descricao').value

  let tarefa = {
    titulo: titulo,
    descricao: descricao,
    status: 'pendente'
  }

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].titulo === titulo) {
      alert('Tarefa já existe!')
      return
    }
  }

  titulo.value = ''
  descricao.value = ''

  tarefas.push(tarefa)
  localStorage.setItem('tarefas', JSON.stringify(tarefas))
  mostrar()
}

function mostrar() {
  const lista = document.getElementById('lista')
  lista.innerHTML = ''

  for (let i = 0; i < tarefas.length; i++) {
    let item = document.createElement('li')
    item.innerHTML =
      tarefas[i].titulo +
      ' - ' +
      tarefas[i].descricao +
      (tarefas[i].status === 'pendente'
        ? '<span class="pendente">' + tarefas[i].status + '</span>'
        : '<span class="concluida">' + tarefas[i].status + '</span>') +
      (tarefas[i].status === 'pendente'
        ? '<button class="btn-concluir" onclick="concluir(' +
          i +
          ')">Concluir</button>'
        : '<button class="btn-excluir" onclick="excluir(' +
          i +
          ')">Excluir</button>')

    item.classList.add('cardTarefa')
    lista.appendChild(item)
  }
}

function concluir(i) {
  if (tarefas[i].status === 'pendente') {
    tarefas[i].status = 'concluida'
    mostrar()
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
  }
}

function excluir(i) {
  tarefas.splice(i, 1)
  mostrar()
  verificarTarefa()
  localStorage.setItem('tarefas', JSON.stringify(tarefas))
}

function filtrarPorStatus(status) {
  const lista = document.getElementById('lista')
  lista.innerHTML = ''

  if (status === 'todos') {
    mostrar()
  } else if (status === 'pendente') {
    for (let i = 0; i < tarefas.length; i++) {
      if (tarefas[i].status === 'pendente') {
        let item = document.createElement('li')
        item.innerHTML =
          tarefas[i].titulo +
          ' - ' +
          tarefas[i].descricao +
          '<span class="pendente">' +
          tarefas[i].status +
          '</span>' +
          '<button class="btn-concluir" onclick="concluir(' +
          i +
          ')">Concluir</button>'
        item.classList.add('cardTarefa')
        lista.appendChild(item)
      }
    }
  } else if (status === 'concluida') {
    for (let i = 0; i < tarefas.length; i++) {
      if (tarefas[i].status === 'concluida') {
        let item = document.createElement('li')
        item.innerHTML =
          tarefas[i].titulo +
          ' - ' +
          tarefas[i].descricao +
          '<span class="concluida">' +
          tarefas[i].status +
          '</span>' +
          '<button class="btn-excluir" onclick="excluir(' +
          i +
          ')">Excluir</button>'
        item.classList.add('cardTarefa')
        lista.appendChild(item)
      }
    }
  }
}
