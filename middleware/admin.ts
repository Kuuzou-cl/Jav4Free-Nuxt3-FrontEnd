// For the pages of the admin area: visitors go to the login. It only decides what is shown;
// the API checks the session in each request.
export default defineNuxtRouteMiddleware(async () => {
    if (!await fetchAdminUser()) return navigateTo('/login', { replace: true });
});
