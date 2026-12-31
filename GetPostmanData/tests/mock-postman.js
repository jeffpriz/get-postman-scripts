const Module = require('node:module');

const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
    if (request === 'request-promise-native') {
        return async function (options) {
            const responses = {
                'https://api.getpostman.com/collections/': {
                    collections: [{ name: 'Example', uid: 'collection-id' }]
                },
                'https://api.getpostman.com/collections/collection-id': {
                    collection: { info: { name: 'Example' }, item: [{ name: 'Request', values: [1, 2] }] }
                },
                'https://api.getpostman.com/environments/': {
                    environments: [{ name: 'Local', uid: 'environment-id' }]
                },
                'https://api.getpostman.com/environments/environment-id': {
                    environment: { name: 'Local', values: [{ key: 'host', value: 'localhost' }] }
                }
            };
            if (!Object.hasOwn(responses, options.uri)) {
                throw new Error(`Unexpected request: ${options.uri}`);
            }
            return responses[options.uri];
        };
    }
    return originalLoad.apply(this, arguments);
};
