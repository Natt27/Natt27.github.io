import PropTypes from "prop-types";

function SectionTitle({ title1, title2, description }) {
  return (
    <>
      <h2 className="animate-fade-in text-foreground mb-4 text-center text-4xl font-bold md:text-5xl">
        {title1}{" "}
        <span className="from-primary to-secondary bg-gradient-to-r bg-clip-text text-transparent">
          {title2}
        </span>
      </h2>
      <p className="text-muted-foreground mx-auto mb-12 max-w-2xl text-center">
        {description}
      </p>
    </>
  );
}

SectionTitle.propTypes = {
  title1: PropTypes.string,
  title2: PropTypes.string,
  description: PropTypes.string,
};

export default SectionTitle;
