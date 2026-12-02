/**
 * AJAX news listing (filters, search, pagination).
 * Requires Alpine.js + matrixNewsListingConfig from wp_localize_script.
 */
(function () {
  function cfg() {
    return window.matrixNewsListingConfig || {};
  }

  document.addEventListener('alpine:init', function () {
    Alpine.data('matrixNewsListing', function () {
      return {
        cat: '',
        q: '',
        paged: 1,
        loading: false,
        pageId: 0,
        perPage: 9,
        fallbackTag: 'INSIGHT',
        _req: 0,

        init() {
          var el = this.$el;
          this.cat = el.getAttribute('data-cat') || '';
          this.q = el.getAttribute('data-q') || '';
          this.paged = parseInt(el.getAttribute('data-paged') || '1', 10) || 1;
          this.pageId = parseInt(el.getAttribute('data-page-id') || '0', 10) || 0;
          this.perPage = parseInt(el.getAttribute('data-per-page') || '9', 10) || 9;
          this.fallbackTag = el.getAttribute('data-fallback-tag') || 'INSIGHT';

          window.addEventListener('popstate', () => {
            var params = new URLSearchParams(window.location.search);
            this.cat = params.get('news_cat') || '';
            this.q = params.get('news_q') || '';
            var path = window.location.pathname;
            var m = path.match(/\/page\/(\d+)\/?$/);
            this.paged = m ? parseInt(m[1], 10) : 1;
            this.fetchResults(false);
          });
        },

        setCat(slug) {
          this.cat = slug || '';
          this.paged = 1;
          this.fetchResults(true);
        },

        submitSearch() {
          this.paged = 1;
          this.fetchResults(true);
        },

        onResultsClick(event) {
          var link = event.target.closest('[data-news-page]');
          if (!link) return;
          event.preventDefault();
          var page = parseInt(link.getAttribute('data-news-page') || '1', 10) || 1;
          if (page === this.paged) return;
          this.paged = page;
          this.fetchResults(true);
          this.$el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },

        fetchResults(push) {
          var conf = cfg();
          if (!conf.ajaxUrl) return;

          var reqId = ++this._req;
          this.loading = true;

          var body = new FormData();
          body.append('action', 'matrix_news_listing');
          body.append('nonce', conf.nonce || '');
          body.append('page_id', String(this.pageId));
          body.append('per_page', String(this.perPage));
          body.append('fallback_tag', this.fallbackTag);
          body.append('news_cat', this.cat);
          body.append('news_q', this.q);
          body.append('paged', String(this.paged));

          fetch(conf.ajaxUrl, {
            method: 'POST',
            credentials: 'same-origin',
            body: body,
          })
            .then(function (r) {
              return r.json();
            })
            .then((data) => {
              if (reqId !== this._req) return;
              this.loading = false;
              if (!data || !data.success || !data.data) return;
              if (this.$refs.results) {
                this.$refs.results.innerHTML = data.data.html || '';
              }
              if (typeof data.data.cat === 'string') this.cat = data.data.cat;
              if (typeof data.data.q === 'string') this.q = data.data.q;
              if (data.data.paged) this.paged = parseInt(data.data.paged, 10) || 1;
              if (push && data.data.url) {
                history.pushState({ newsListing: true }, '', data.data.url);
              }
            })
            .catch(() => {
              if (reqId !== this._req) return;
              this.loading = false;
            });
        },
      };
    });
  });
})();
