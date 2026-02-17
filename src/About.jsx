import './About.css'

function About() {
    return(
        <div className="about-page">
            {/* About Header */}
            <section className="about-header py-5 bg-light">
                <div className="container">
                    <h1 className="display-4 mb-4">About QuickDeal</h1>
                    <p className="lead">Discover our story and mission</p>
                </div>
            </section>

            {/* About Content */}
            <section className="about-content py-5">
                <div className="container">
                    <div className="row align-items-center mb-5">
                        <div className="col-md-6 mb-4 mb-md-0">
                            <img 
                                src="https://via.placeholder.com/400x300?text=About+Image" 
                                alt="About Us" 
                                className="img-fluid rounded"
                            />
                        </div>
                        <div className="col-md-6">
                            <h2>Our Story</h2>
                            <p>QuickDeal was founded with a vision to provide exceptional quality and outstanding service to our customers. With years of experience in the industry, we have built a reputation for excellence.</p>
                            <p>Our team is dedicated to innovation and customer satisfaction, ensuring that every interaction with QuickDeal exceeds expectations.</p>
                        </div>
                    </div>

                    {/* Gallery Section */}
                    <h2 className="text-center my-5">Our Gallery</h2>
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+1" 
                                alt="Gallery 1" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+2" 
                                alt="Gallery 2" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+3" 
                                alt="Gallery 3" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+4" 
                                alt="Gallery 4" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+5" 
                                alt="Gallery 5" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                        <div className="col-md-4 mb-4">
                            <img 
                                src="https://via.placeholder.com/300x300?text=Gallery+6" 
                                alt="Gallery 6" 
                                className="img-fluid rounded gallery-image"
                            />
                        </div>
                    </div>

                    {/* Mission Section */}
                    <section className="mission-section my-5 p-4 bg-light rounded">
                        <h2>Our Mission</h2>
                        <p className="lead">To deliver exceptional value and service to our customers while maintaining the highest standards of quality and integrity.</p>
                    </section>
                </div>
            </section>
        </div>
    )
}

export default About