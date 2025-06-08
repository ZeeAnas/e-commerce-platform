
const fs = require('fs');
const specPath = './swagger-output.json';

const spec = JSON.parse(fs.readFileSync(specPath));


function friendlyName(path) {
  return path
    .replace(/\/\{?(\w+)\}?/g, '/$1')
    .split('/')
    .filter(Boolean)
    .map(s => s[0].toUpperCase() + s.slice(1))
    .join(' ');
}

for (const [path, methods] of Object.entries(spec.paths)) {
  for (const [verb, op] of Object.entries(methods)) {
    
    if (!op.description) {
      const name = friendlyName(path) || 'Root';
      const action = {
        get:    'Retrieve',
        post:   'Create',
        put:    'Update',
        delete: 'Delete'
      }[verb] || 'Call';
      op.description = `${action} ${name}`;
    }

    if (verb === 'get' && path !== '/') {
      const resp200 = op.responses && op.responses['200'];
      if (resp200 && !resp200.schema) {
        const defName = path.includes('{')
          ? friendlyName(path).slice(0, -1)
          : friendlyName(path);
        if (spec.definitions[defName]) {
          resp200.schema = path.endsWith('}')
            ? { $ref: `#/definitions/${defName}` }
            : { type: 'array', items: { $ref: `#/definitions/${defName}` } };
        }
      }
    }

    if (verb === 'post' || verb === 'put') {
      const hasBodyParam = op.parameters && op.parameters.some(p => p.in === 'body');
      if (!hasBodyParam) {
        const defName = friendlyName(path);
        if (spec.definitions[defName]) {
          op.parameters = op.parameters || [];
          op.parameters.push({
            in: 'body',
            name: 'payload',
            required: true,
            schema: { $ref: `#/definitions/${defName}` }
          });
          op.responses = op.responses || {};
          const resp = op.responses['200'] = op.responses['200'] || {};
          resp.description = resp.description || 'OK';
          if (!resp.schema) resp.schema = { $ref: `#/definitions/${defName}` };
        }
      }
    }
  }
}

fs.writeFileSync(specPath, JSON.stringify(spec, null, 2));
