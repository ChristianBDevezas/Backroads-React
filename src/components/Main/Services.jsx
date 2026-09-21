import Title from "./Title";
import { services } from "../../data/data-website";

const Services = () => {
  return (
    <section id="services" className="services">
        {/* <h2 className="services__title">OUR <span>SERVICES</span></h2> */}
        {/* replaced className to apply the Title from Title.jsx */}
        {/* <h2 className="section__title">OUR <span>SERVICES</span></h2> */}
        <Title title="OUR" subtitle="SERVICES" />

        <div className="services__content">
            {services.map((service) => {
                return (
                    <article key={service.id} className="services__content__item">
                        <div className="services-icon">
                            <i className={service.icon}></i>
                        </div>

                        <div className="services-info">
                            <h4 className="services-title">{service.title}</h4>

                            <p className="services-para">
                                {service.text}
                            </p>
                        </div>
                    </article>
                )
            })}
            {/* <article className="services__content__item">
                <div className="services-icon">
                    <i className="fas fa-wallet fa-fw"></i>
                </div>

                <div className="services-info">
                    <h4 className="services-title">Saving Money</h4>

                    <p className="services-para">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.
                    </p>
                </div>
            </article>

            <article className="services__content__item">
                <div className="services-icon">
                    <i className="fas fa-tree fa-fw"></i>
                </div>

                <div className="services-info">
                    <h4 className="services-title">Endless Hicking</h4>

                    <p className="services-para">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.
                    </p>
                </div>
            </article>

            <article className="services__content__item">
                <div className="services-icon">
                    <i className="fas fa-socks fa-fw"></i>
                </div>

                <div className="services-info">
                    <h4 className="services-title">Amazing Comfort</h4>

                    <p className="services-para">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.
                    </p>
                </div>
            </article> */}
        </div>
    </section>
  )
}

export default Services;