import Title from './Title.jsx';
import { tours } from '../../data/data-website.jsx';

function Tours() {
  return (
    <section id="tours" className="tours">
        {/* <h2 className="tours__title">FEATURED <span>TOURS</span></h2> */}
        {/* replaced className to apply the Title from Title.jsx */}
        {/* <h2 className="section__title">FEATURED <span>TOURS</span></h2> */}
        <Title title='FEATURED' subtitle='TOURS' />

        <div className="tours__content">
            {tours.map((tour) => {
                const {id, img, title, date, text, country, days, price} = tour;

                return (
                    <article key={id} className="tours__content__item">
                        <div className="tours-image">
                            <img src={img} alt={title} className="tours-image" />
                            <span>{date}</span>
                        </div>

                        <div className="tours-info">
                            <div className="tours-title">{title}</div>

                            <p className="tours-para">
                                {text}
                            </p>

                            <div className="tours-footer">
                                <p><i className="fas fa-map"></i> {country}</p>
                                <p>{days}</p>
                                <p>{price}</p>
                            </div>
                        </div>
                    </article>

                    // <article key={tour.id} className="tours__content__item">
                    //     <div className="tours-image">
                    //         <img src={tour.img} alt={tour.title} className="tours-image" />
                    //         <span>{tour.date}</span>
                    //     </div>

                    //     <div className="tours-info">
                    //         <div className="tours-title">{tour.title}</div>

                    //         <p className="tours-para">
                    //             {tour.text}
                    //         </p>

                    //         <div className="tours-footer">
                    //             <p><i className="fas fa-map"></i> {tour.country}</p>
                    //             <p>{tour.days}</p>
                    //             <p>{tour.price}</p>
                    //         </div>
                    //     </div>
                    // </article>
                )
            })}

            {/* <article className="tours__content__item">
                <div className="tours-image">
                    <img src="./images/tour-1.jpeg" alt="Tibet Image" className="tours-image" />
                    <span>Augst 26th, 2020</span>
                </div>

                <div className="tours-info">
                    <div className="tours-title">Tibet Adventure</div>

                    <p className="tours-para">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.
                    </p>

                    <div className="tours-footer">
                        <p><i className="fas fa-map"></i> China</p>
                        <p>6 Days</p>
                        <p>From $2100</p>
                    </div>
                </div>
            </article>

            <article className="tours__content__item">
                <div className="tours-image">
                    <img src="./images/tour-2.jpeg" alt="Java Image" className="tours-image" />
                    <span>October 2nd, 2020</span>
                </div>

                    <div className="tours-info">
                    <div className="tours-title">Tibet Adventure</div>

                    <p className="tours-para">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.
                    </p>

                    <div className="tours-footer">
                        <p><i className="fas fa-map"></i> Indonesia</p>
                        <p>10 Days</p>
                        <p>From $1400</p>
                    </div>
                </div>
                    
            </article>

            <article className="tours__content__item">
                <div className="tours-image">
                    <img src="./images/tour-3.jpeg" alt="Hong Kong Image" className="tours-image" />
                    <span>September 16th, 2020</span>
                </div>
                    
                    <div className="tours-info">
                    <div className="tours-title">Tibet Adventure</div>

                    <p className="tours-para">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.
                    </p>

                    <div className="tours-footer">
                        <p><i className="fas fa-map"></i> Hong Kong</p>
                        <p>7 Days</p>
                        <p>From $5000</p>
                    </div>
                </div>
            </article>

            <article className="tours__content__item">
                <div className="tours-image">
                    <img src="./images/tour-4.jpeg" alt="Kenya Image" className="tours-image" />
                    <span>December 16, 2020</span>
                </div>
                    
                <div className="tours-info">
                    <div className="tours-title">Tibet Adventure</div>

                    <p className="tours-para">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.
                    </p>

                    <div className="tours-footer">
                        <p><i className="fas fa-map"></i> Kenya</p>
                        <p>20 Days</p>
                        <p>From $3500</p>
                    </div>
                </div>
            </article> */}
        </div>
    </section>
  )
}

export default Tours;