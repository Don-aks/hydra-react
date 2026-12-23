export default function (plop) {
  plop.setGenerator('component', {
    description: 'Create a component',

    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Component name:',
      },
    ],

    actions: [
      {
        type: 'addMany',
        destination: 'src/components/{{pascalCase name}}/',
        base: 'templates/component/',
        templateFiles: 'templates/component/*.hbs',
        stripExtensions: ['hbs'],
      },
    ],
  });
}
