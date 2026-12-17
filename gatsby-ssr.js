const React = require('react');

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <script
      key=""
      dangerouslySetInnerHTML={{
        __html: `
        (function() {
    try {
        var strConfig = localStorage.getItem('config');
        if (strConfig) {
            var c = JSON.parse(strConfig);
            if(c.darkMode) {
                document.documentElement.classList.add('dark');
            }
        } else {
          if(!!window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
          }
        }
    } catch (e) {}
  })();`
          .replace(/\n/g, ' ')
          .replace(/ {2}/g, ''),
      }}
    />,
  ]);
};

// Gatsby inlines the global CSS into every page head. A link serves it one time.
exports.onPreRenderHTML = ({ getHeadComponents, replaceHeadComponents }) => {
  replaceHeadComponents(
    getHeadComponents().map((el) => {
      if (el && el.props && el.type === 'style' && el.props['data-href']) {
        return <link key={el.props['data-href']} rel="stylesheet" href={el.props['data-href']} />;
      }
      return el;
    }),
  );
};
