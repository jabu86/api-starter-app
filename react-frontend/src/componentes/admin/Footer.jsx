function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="admin-footer">
      <span className="admin-footer-brand">
        <span className="admin-footer-mark">B</span>
        <span>
          <strong>Bhala</strong>
          <small>Administration</small>
        </span>
      </span>
      <span className="admin-footer-copyright">
        &copy; {year} Bhala. All rights reserved.
      </span>
      <span className="admin-footer-status">
        <span aria-hidden="true" />
        Admin workspace
      </span>
    </footer>
  );
}

export default Footer;
