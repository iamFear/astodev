module.exports = {
  ci: {
    collect: {
      staticDistDir: './out',
      url: ['http://localhost/', 'http://localhost/en/'],
      numberOfRuns: 3,
      settings: {
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      },
    },
    assert: {
      assertions: Object.fromEntries(
        ['performance', 'accessibility', 'best-practices', 'seo'].map((category) => [
          `categories:${category}`,
          ['error', { minScore: 0.95, aggregationMethod: 'median' }],
        ])
      ),
    },
    upload: {
      target: 'filesystem',
      outputDir: './lighthouse-reports',
    },
  },
};
