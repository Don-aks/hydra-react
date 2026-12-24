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
        destination: 'src/components/',
        base: 'templates/component/',
        templateFiles: 'templates/component/*.hbs',
        stripExtensions: ['hbs'],
      },
    ],
  });

  plop.setGenerator('section', {
    description: 'Create a section',

    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Section name:',
      },
    ],

    actions: [
      {
        type: 'addMany',
        destination: 'src/sections/',
        base: 'templates/section/',
        templateFiles: 'templates/section/*.hbs',
        stripExtensions: ['hbs'],
      },
    ],
  });
}
