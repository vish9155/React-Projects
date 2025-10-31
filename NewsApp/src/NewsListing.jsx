export default function NewsApp({ data }) {

    return (
        <>
            <div className="cards">
                {
                    data.map((item, index) => {
                        return (
                            <div key={index} className="card">
                                <div className="info">
                                    
                                        <img src={item.urlToImage} alt="" />
                                    
                                    <div className="content">
                                        <h4 className="title">{item.title}</h4>
                                        <em className="em">{item.publishedAt}</em>
                                        <h6 className="description">{item.description}</h6>
                                        <div className="btn">
                                            <button onClick={() => { window.open(item.url) }}>Read More</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}