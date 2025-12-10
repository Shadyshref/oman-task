const Footer = () => {
  return (
    <div>
      <footer className=" text-white max-w-6xl mt-4 rounded-2xl py-5" style={{backgroundColor:"var(--color-footer)"}}>
        <div className="max-w-screen-xl mx-auto flex flex-col items-center justify-center px-4">
          <p className="text-center text-sm md:text-base">
            © مع تحيات الفرق الإشرافية بمحافظة الوسطى
            <br />
            أ/ محمد حمودة (99508328) و أ/ مصطفى علي (كبسولة خير) (90968355)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
