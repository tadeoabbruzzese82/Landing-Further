const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Further Academy. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
