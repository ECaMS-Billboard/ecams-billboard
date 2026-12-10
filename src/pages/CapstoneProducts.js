const CapstoneProducts = () => {
    const products = [
        {
            title: "QuizMaster: An Alternative to Quizlet",
            image: "QuizMasterFlyer.png",
            link: "https://quizmaster-c66a2.web.app/home",
            buttonText: "Try QuizMaster",
            description: "QuizMaster is your interactive platform to test your knowledge, challenge yourself, or create your own quizzes. Whether you're prepping for an exam or just having fun, QuizMaster offers a way to sharpen your mind with a variety of quizzes.",

        },
        {
            title: "LU-Bucks",
            image: "Lu-Bucks.png",
            link: "https://main.d201yyvy2d1qne.amplifyapp.com/index.html",
            buttonText: "Try LU-Bucks",
            description: "LU-Bucks is a participation platform for Lewis University students and staff. Create an account, share feedback through surveys and event/improvement ideas, earn submission credits, and use those credits for weekly and monthly raffle entries.",
        },
        {
            title: "SyllaBye",
            image: "Syllabye.png",
            link: "https://syllabye-4a90d.web.app/",
            buttonText: "Try SyllaBye",
            description: "SyllaBye is a web application that allows professors to upload their Syllabi for the university to view and manage.",
        },
        {
            title: "PitHub",
            image: "PitHub.png",
            link: "https://backend--pithub-test-kd.us-east4.hosted.app/classes",
            buttonText: "Try PitHub",
            description: "PitHub is a Centralized Academic Resource Hub for Lewis University, designed to make instructional content easier to organize, access, and share. Our platform provides a centralized environment where university faculty, staff, as well as students can manage educational videos and documents in one place.",

        },
        {
            title: "Stories",
            image: "Stories.png",
            link: "https://back--stories-dec4a.us-east4.hosted.app/",
            buttonText: "Try Stories",
            description: "Stories is meant to better track your Scrum Team's user Stories and help organize you product and sprint backlogs. This website allows you to create new projects and Stories to add to your product backlog, which you can then move to your sprint backlog. You will be able to input the ID, priority, estimate, spike, status, assignment, and description within the site and it will be added to your product backlog automatically. You will then be able to move these Stories to the sprint backlog when your team is ready to do so.",
        }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-900 via-black to-black p-8 flex flex-col items-center text-center">
            <h1 className="text-red-500 text-4xl font-extrabold mb-6 underline">
                Capstone Products
            </h1>
            <p className="text-gray-300 mb-8 max-w-2xl">
                Explore creative projects developed by our Capstone teams — each
                showcasing innovation, design, and collaboration.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full items-start">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="group bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-64 object-cover"
                        />
                        <div className="p-6">
                            <h2 className="text-red-500 text-2xl font-bold mb-2">
                                {product.title}
                            </h2>
                            <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-96 group-hover:opacity-100">
                                <p className="text-gray-300 mb-4">
                                    {product.description}
                                </p>
                            </div>
                            <a
                                href={product.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <button
                                    type="button"
                                    className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-blue-600 hover:to-indigo-500 focus:ring-4 focus:outline-none focus:ring-cyan-300 font-medium rounded-lg text-sm px-6 py-2.5 transition duration-200"
                                >
                                    {product.buttonText}
                                </button>
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-red-500 text-2xl font-bold mt-12">
                More Capstone Products Coming Soon.
            </h2>
            <p className="mt-8 text-sm text-gray-500">
            © 2026 Lewis University • Powered by ECaMS
          </p>
        </div>
    );
};

export default CapstoneProducts;