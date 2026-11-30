/**
 * pnpm component NomeDoComponente -> src/components/Nome/ com os 4 arquivos + story
 * pnpm template NomeDaTela        -> src/templates/NomeTemplate/ (4 arquivos + story) + hook + conteudo
 * pnpm page NomeDaTela            -> tudo do template + a rota em src/routes/
 * Sem desvio: todo componente nasce com a mesma anatomia.
 */
const componente = [
  {
    type: 'add',
    path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.schema.ts',
    templateFile: 'plop-templates/component/schema.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.types.ts',
    templateFile: 'plop-templates/component/types.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.styles.ts',
    templateFile: 'plop-templates/component/styles.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.tsx',
    templateFile: 'plop-templates/component/component.tsx.hbs',
  },
  {
    type: 'add',
    path: 'src/components/{{pascalCase name}}/{{pascalCase name}}.stories.tsx',
    templateFile: 'plop-templates/component/stories.tsx.hbs',
  },
]

const template = [
  {
    type: 'add',
    path: 'src/templates/{{pascalCase name}}Template/{{pascalCase name}}Template.schema.ts',
    templateFile: 'plop-templates/template/schema.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/templates/{{pascalCase name}}Template/{{pascalCase name}}Template.types.ts',
    templateFile: 'plop-templates/template/types.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/templates/{{pascalCase name}}Template/{{pascalCase name}}Template.styles.ts',
    templateFile: 'plop-templates/template/styles.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/templates/{{pascalCase name}}Template/{{pascalCase name}}Template.tsx',
    templateFile: 'plop-templates/template/template.tsx.hbs',
  },
  {
    type: 'add',
    path: 'src/templates/{{pascalCase name}}Template/{{pascalCase name}}Template.stories.tsx',
    templateFile: 'plop-templates/template/stories.tsx.hbs',
  },
  {
    type: 'add',
    path: 'src/hooks/use{{pascalCase name}}.ts',
    templateFile: 'plop-templates/template/hook.ts.hbs',
  },
  {
    type: 'add',
    path: 'src/content/{{camelCase name}}.ts',
    templateFile: 'plop-templates/template/content.ts.hbs',
  },
]

const nomeDaTela = {
  type: 'input',
  name: 'name',
  message: 'Nome da tela (PascalCase, sem "Template"):',
}

export default function (plop) {
  plop.setGenerator('component', {
    description:
      'Componente com .schema.ts, .types.ts, .styles.ts, .tsx e .stories.tsx',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Nome do componente (PascalCase):',
      },
    ],
    actions: componente,
  })

  plop.setGenerator('template', {
    description:
      'Template (tela) em src/templates/ com os 4 arquivos + story + hook + conteudo',
    prompts: [nomeDaTela],
    actions: template,
  })

  plop.setGenerator('page', {
    description:
      'Pagina completa: template + hook + conteudo + rota em src/routes/',
    prompts: [nomeDaTela],
    actions: [
      ...template,
      {
        type: 'add',
        path: 'src/routes/{{kebabCase name}}.tsx',
        templateFile: 'plop-templates/page/route.tsx.hbs',
      },
    ],
  })
}
