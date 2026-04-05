import img1 from "../../assets/1_1.png";
import img2 from "../../assets/Layer 11.svg";
import img3 from "../../assets/Layer 2.svg";
import img4 from "../../assets/Layer 3.svg";
import img5 from "../../assets/Layer 4.svg";

const gallery = [img1, img2, img3, img4, img5];

const Description = () => {
  return (
    <section className="bg-bg-card py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-10">

        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-6">
          {gallery.map((img, i) => (
            <img
              key={i}
              src={img}
            
            />
          ))}
        </div>




      </div>
    </section>
  );
};

export default Description;
