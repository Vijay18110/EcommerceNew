import { PhotoProvider, PhotoView } from "react-photo-view";
export default function ImageGallery({ images = [] }) {
    if (!images || images.length === 0) {
        return (
            <p className="text-center text-muted py-5">
                No images to display
            </p>
        );
    }
    return (
        <div className="container-fluid my-4 mx-1">
            {/* Gallery Grid */}
            <div className="row g-3">
                {images.map((img, index) => (
                    <div key={img.id ?? index} className="col-6 col-md-4 col-lg-3">
                        <div className="card h-100 border-0 shadow-sm">
                            <div className="overflow-hidden rounded"
                            // style={{
                            //     backgroundImage: `url(${img})`,
                            //     cursor: "pointer",
                            //     height: "220px",
                            //     width: "100%",
                            //     backgroundSize: "cover",
                            //     transition: "transform 0.3s ease",
                            //     backgroundRepeat: "no-repeat"
                            // }}
                            >
                                <PhotoProvider>
                                    <PhotoView src={img}>
                                        <img
                                            src={img}
                                            className="card-img-top img-fluid gallery-img"
                                            loading="lazy"
                                            style={{
                                                cursor: "pointer",
                                                height: "220px",
                                                width: "100%",
                                                objectFit: "cover",
                                                transition: "transform 0.3s ease",
                                            }}
                                            title="Click To View"
                                            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                                            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                        />
                                    </PhotoView>
                                </PhotoProvider>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
