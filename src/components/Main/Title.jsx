const Title = ({title, subtitle}) => {
  return (
    // <h2 className="section__title">ABOUT <span>US</span></h2>
    <h2 className="section__title">{title} <span>{subtitle}</span></h2>
  )
}

export default Title;