// Page-level errors shown by error.vue. `fatal` makes them render the error
// page on client-side navigation too, not only on the server.

export const invalidParamsError = () =>
    createError({ statusCode: 500, statusMessage: 'It seems that you are using invalid parameters!', fatal: true });

export const deadEndError = () =>
    createError({ statusCode: 404, statusMessage: 'You found a dead end!', fatal: true });

export const loadFailedError = () =>
    createError({ statusCode: 503, statusMessage: 'We could not load this page. Please try again in a moment.', fatal: true });
