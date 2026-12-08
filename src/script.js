let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];


function mostrarVisitas(){

     const listaVisitas = document.getElementById("lista-visitas");


  listaVisitas.innerHTML = "";

  for (var visita of visitas) {

    const dataFormatada = visita.data.split("-").reverse().join("/")

    listaVisitas.innerHTML += ` 
        <li>
            <span class="area">${visita.area}</span>
            <h3>${visita.empresa}</h3>
            <p>${visita.cidade} - ${dataFormatada} ás ${visita.horario}</p>
            <p>${visita.vagas} vagas - Turma: ${visita.turma}</p>
            <p>Professor(a): ${visita.responsavel}</p>
            <p>${visita.observacoes}</p>
            <br>
            <div class="acoes-card">
                <button type="button" class="excluir"  onclick="deletar('${visita.empresa}')">Excluir</button>
            </div>
        </li>
    `

  }
}

function cadastrarVisitas(){

  var empresa = document.getElementById("empresa").value
  var cidade = document.getElementById("cidade").value
  var area = document.getElementById("area").value
  var turma = document.getElementById("turma").value
  var responsavel = document.getElementById("responsavel").value
  var data = document.getElementById("data").value
  var horario = document.getElementById("horario").value
  var vagas = document.getElementById("vagas").value
  var observacoes = document.getElementById("observacoes").value

    if(empresa === "" || cidade === "" || area === "" || turma === "" ||
       responsavel === "" || data === "" || horario === "" || vagas === "" ||
       observacoes === ""){ 
        alert("Ainda tem um campo vazio!")
        return;
    } 

  var novaVisita = {
    empresa,
    cidade,
    area,
    turma,
    responsavel,
    data,
    horario,
    vagas,
    observacoes
  }

  visitas.push(novaVisita);

  mostrarVisitas();

  document.getElementById("empresa").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("area").value = "";
  document.getElementById("turma").value = "";
  document.getElementById("responsavel").value = "";
  document.getElementById("data").value = "";
  document.getElementById("horario").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("observacoes").value = "";

}

function deletar(empresa){
    var querDeletar = confirm("Deseja mesmo apagar a visita a empresa" + "' " + empresa + " '");
  if (querDeletar === false) {
    return;
  }

  visitas = visitas.filter((item) => item.empresa !== empresa);
  mostrarVisitas();
}

mostrarVisitas();