import PropTypes from 'prop-types';

// ----------------------------------------------------------------------
// Үнийн хуудас шинэ сайтын SiteShell-ийг өөрөө ашигладаг тул
// хуучин SimpleLayout-ыг энд хэрэглэхгүй.

export default function Layout({ children }) {
  return children;
}

Layout.propTypes = {
  children: PropTypes.node,
};
