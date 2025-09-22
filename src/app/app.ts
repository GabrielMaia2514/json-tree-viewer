import { CommonModule, KeyValue } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JsonTree } from './json-tree/json-tree';

@Component({
  selector: 'app-root',
  imports: [CommonModule, JsonTree],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

  
export class App implements OnInit {
  total = 10
  meuJson = {
  nome: "Tech Solutions Ltda.",
  fundacao: 1998,
  ativo: true,
  enderecos: [
    {
      tipo: "matriz",
      logradouro: "Rua das Inovações, 123",
      bairro: "Centro",
      cidade: "São Paulo",
      estado: "SP",
      cep: "01010-010",
      pais: "Brasil",
    },
    {
      tipo: "filial",
      logradouro: "Avenida da Tecnologia, 456",
      bairro: "Jardins",
      cidade: "Rio de Janeiro",
      estado: "RJ",
      cep: "22020-020",
      pais: "Brasil",
    },
  ],
  departamentos: [
    {
      id: 1,
      nome: "Desenvolvimento",
      funcionarios: [
        {
          id: 101,
          nome: "Ana Silva",
          cargo: "Desenvolvedora Front-end",
          salario: 8500.5,
          data_admissao: "2017-05-10",
          habilidades: ["Angular", "TypeScript", "CSS", "HTML5"],
          projetos: [
            {
              id: "P1001",
              nome: "App Mobile Cliente",
              status: "Em andamento",
              deadline: "2025-12-31",
            },
            {
              id: "P1002",
              nome: "Portal Interno",
              status: "Concluído",
              deadline: "2024-07-20",
            },
          ],
        },
        {
          id: 102,
          nome: "Carlos Pereira",
          cargo: "Desenvolvedor Back-end",
          salario: 9000.75,
          data_admissao: "2018-08-01",
          habilidades: ["Node.js", "Python", "Docker", "SQL"],
          projetos: [
            {
              id: "P1001",
              nome: "App Mobile Cliente",
              status: "Em andamento",
              deadline: "2025-12-31",
            },
          ],
        },
      ],
    },
    {
      id: 2,
      nome: "Marketing",
      funcionarios: [
        {
          id: 201,
          nome: "Beatriz Lima",
          cargo: "Analista de Marketing",
          salario: 6200,
          data_admissao: "2019-11-15",
          habilidades: ["SEO", "Google Ads", "Copywriting"],
          projetos: [
            {
              id: "P2001",
              nome: "Campanha Natal 2025",
              status: "Planejamento",
              deadline: "2025-11-30",
            },
          ],
        },
      ],
    },
  ],
  clientes: [
    {
      id: 5001,
      nome: "Loja Central",
      contato: {
        telefone: "+55 11 91234-5678",
        email: "contato@lojacentral.com.br",
      },
      compras: [
        {
          pedido: "C10001",
          data: "2025-06-01",
          itens: [
            { produto: "Software CRM", quantidade: 2, preco_unitario: 2500.0 },
            { produto: "Suporte Técnico", quantidade: 12, preco_unitario: 150.0 },
          ],
          total: 5800.0,
          status: "Pago",
        },
        {
          pedido: "C10002",
          data: "2025-06-15",
          itens: [
            { produto: "Licença Software ERP", quantidade: 1, preco_unitario: 12000.0 },
          ],
          total: 12000.0,
          status: "Pendente",
        },
      ],
    },
    {
      id: 5002,
      nome: "Indústria ABC",
      contato: {
        telefone: "+55 21 99876-5432",
        email: "contato@industriaabc.com",
      },
      compras: [
        {
          pedido: "C10003",
          data: "2025-05-20",
          itens: [
            { produto: "Consultoria TI", quantidade: 10, preco_unitario: 300.0 },
          ],
          total: 3000.0,
          status: "Pago",
        },
      ],
    },
  ],
  projetos_ativos: [
    {
      id: "P1001",
      nome: "App Mobile Cliente",
      descricao: "Desenvolvimento do aplicativo mobile para clientes finais",
      inicio: "2024-01-15",
      fim_previsto: "2025-12-31",
      lider: "Ana Silva",
      status: "Em andamento",
      equipe: [101, 102],
    },
    {
      id: "P2001",
      nome: "Campanha Natal 2025",
      descricao: "Campanha de marketing para o Natal 2025",
      inicio: "2025-05-01",
      fim_previsto: "2025-11-30",
      lider: "Beatriz Lima",
      status: "Planejamento",
      equipe: [201],
    },
  ],
  financeiro: {
    receitas: 1200000.5,
    despesas: 780000.75,
    lucro_liquido: 420000.75,
    impostos: {
      ISS: 15000,
      IRPJ: 35000,
      CSLL: 12000,
    },
  },
  estatisticas: {
    funcionarios_total: 5,
    clientes_ativos: 2,
    projetos_concluidos: 1,
    anos_atividade: 27,
  },
};
  @ViewChild(JsonTree)
  jsonTreeComponente!: JsonTree;
    ngOnInit(): void {

  }
}
