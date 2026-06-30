/**
 * Blog Module
 * Category filtering for blog posts
 */

export function initBlog() {
  const categoryBtns = document.querySelectorAll('[data-blog-filter]');
  const posts = document.querySelectorAll('[data-blog-category]');
  if (!categoryBtns.length || !posts.length) return;

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.blogFilter;

      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      posts.forEach(post => {
        const postCategory = post.dataset.blogCategory;
        const show = category === 'all' || postCategory === category;
        post.style.display = show ? '' : 'none';
      });
    });
  });
}
