// import aboutImg from '../../../public/images/about.jpeg';
import aboutImg from '/images/about.jpeg';
import Title from './Title';

const About = () => {
  return (
    <section id="about" className="about">
        {/* <h2 className="about__title">ABOUT <span>US</span></h2> */}
        {/* replaced className to apply the Title from Title.jsx */}
        {/* <h2 className="section__title">ABOUT <span>US</span></h2> */}
        <Title title='ABOUT' subtitle='US' />

        <div className="about__content">
            <div className="about__content__image">
                {/* <img src="./images/about.jpeg" alt="Beach Image" /> */}
                <img src={aboutImg} alt="Beach Image" />
            </div>
                
            <div className="about__content__info">
                <h3 className="about-title">Explore The Difference</h3>

                <p className="about-para">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur quisquam harum nam cumque temporibus explicabo dolorum sapiente odio unde dolor?</p>

                <p className="about-para">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur quisquam harum nam cumque temporibus explicabo dolorum sapiente odio unde dolor?</p>

                <a href="https://www.google.com" target='_blank' className="about-btn">READ MORE</a>
            </div>
        </div>
    </section>
  )
}

export default About;