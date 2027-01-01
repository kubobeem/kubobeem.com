// kubobeem.com / www.kubobeem.com -> https://kubobeem.me/ (302)
// Temporary until the migration to .com as the canonical domain.
// 302 on purpose: a cached 301 would fight the later reversal.
export default {
  fetch() {
    return Response.redirect("https://kubobeem.me/", 302);
  },
};
