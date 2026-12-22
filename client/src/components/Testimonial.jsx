import { TestimonialData, assets } from "../assets/assets.js";

const Testimonial = () => {
    return (
        <section className="px-4 sm:px-20 xl:px-32 my-24">
            <div className="text-center">
                <h2 className="text-slate-700 text-[42px] font-semibold">
                    What our users say
                </h2>
                <p className="text-gray-500 max-w-lg mx-auto">
                    See how creators and teams use our AI tools in their everyday work.
                </p>
            </div>

            <div className="flex flex-wrap mt-10 justify-center gap-6">
                {TestimonialData.map((testimonial) => (
                    <article
                        className="w-full sm:w-80 flex flex-col items-center border border-gray-200 bg-white p-8 rounded-xl shadow-sm"
                        key={testimonial.name}
                    >
                        <img
                            className="h-20 w-20 rounded-full object-cover"
                            src={testimonial.image}
                            alt={`${testimonial.name}`}
                        />
                        <h3 className="text-lg text-gray-900 font-medium mt-3">
                            {testimonial.name}
                        </h3>
                        <p className="text-sm text-gray-500">{testimonial.title}</p>
                        <div
                            className="flex items-center justify-center mt-3 gap-1"
                            aria-label={`${testimonial.rating} out of 5 stars`}
                        >
                            {Array.from({ length: 5 }, (_, index) => (
                                <img
                                    className="h-4 w-4"
                                    src={
                                        index < testimonial.rating
                                            ? assets.star_icon
                                            : assets.star_dull_icon
                                    }
                                    alt=""
                                    aria-hidden="true"
                                    key={index}
                                />
                            ))}
                        </div>
                        <p className="text-center text-sm leading-6 mt-4 text-gray-600">
                            {testimonial.content}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default Testimonial;
