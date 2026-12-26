import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Waves, Zap, Clock, Dam, Fan, UtilityPole } from "lucide-react";
import valley from "../img/river-valley.png";
import survey from "../img/seti-river-survey.png";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { api, Slide } from "../slides";

const defaults: Slide[] = [valley,survey].map((id,i)=>({
  id, type:"image/png", ad:false, title:i?"Seti River survey":"Bajhang river valley"
}));
const intro: Slide = {id:"/media/introduction.mp4",type:"video/mp4",title:"Project introduction",ad:true};
const photos = ["Community members at a meeting", "Outdoor public hearing", "Speakers at the public hearing", "Residents gathered outside the meeting hall"];

const systems = [
  { icon: Dam, title: "River Intake", description: "The intake will divert water from the Seti River. Settling basins will remove sediment before the water enters the headrace tunnel." },
  { icon: Fan, title: "Powerhouse", description: "Water will drive two 36 MW vertical Francis turbines. A tailrace tunnel will return the water to the river." },
  { icon: UtilityPole, title: "Grid Connection", description: "A 132 kV double-circuit transmission line will connect the powerhouse to the Kailash Bajhang-Chainpur Hub Substation." },
];

const stats = [
  { icon: Zap, number: "72 MW", label: "Installed Capacity" },
  { icon: Waves, number: "448.35 GWh", label: "Expected Annual Generation" },
  { icon: Clock, number: "4 Hours", label: "Peaking Storage" },
];

const Home = () => {
  const [slides,setSlides] = useState([intro,...defaults]);
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const current = slides[index];
  const src = current === intro ? current.id : "/api/media/"+current.id;
  const move = (step:number)=>setIndex(i=>(i+slides.length+step)%slides.length);
  useEffect(()=>{
    if (!import.meta.env.DEV) return;
    api("slides").then((list:Slide[])=>{
      const photos = list.filter(s=>!s.ad);
      setSlides([list.find(s=>s.ad) ?? intro,...(photos.length?photos:defaults)]);
    }).catch(()=>{}); // Static previews use the bundled project photos.
  },[]);
  useEffect(()=>{
    if (paused) { video.current?.pause(); return; }
    if (video.current) {
      const player = video.current;
      player.play().catch(()=>{if(player===video.current) setPaused(true)});
      return;
    }
    const timer = setTimeout(()=>setIndex(i=>i+1===slides.length?1:i+1),7000);
    return ()=>clearTimeout(timer);
  },[current,paused,slides]);
  return (
    <div id="home" className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-screen pt-24 pb-24 flex items-center justify-center"
        aria-label="Project slideshow"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 1) 19%, rgba(27, 7, 56, 1) 65%, rgba(254, 188, 56, 1) 100%)",
        }}
      >
        {current.ad ? <div className="absolute inset-x-0 top-20 bottom-20">
          {current.type==="video/mp4" ?
            <video ref={video} key={src} src={src} muted controls playsInline aria-label={current.title}
              onPlay={()=>setPaused(false)} onPause={e=>{if(!e.currentTarget.ended)setPaused(true)}}
              onEnded={()=>move(1)} onError={()=>move(1)} className="w-full h-full object-contain"/> :
            <img src={src} alt={current.title} className="w-full h-full object-contain animate-fade-in"/>}
        </div> : <div className="absolute inset-0 opacity-50">
          {slides.map((s,i)=>!s.ad && <img key={s.id} src={defaults.includes(s)?s.id:"/api/media/"+s.id} alt={s.title} aria-hidden={index!==i} className={"absolute inset-0 w-full h-full object-cover transition-opacity duration-700 "+(index===i?"opacity-100":"opacity-0")}/>)}
        </div>}
        <div hidden={current.ad} className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in">
            Malumela <span className="text-law-gold">Hydroelectric</span> Project
          </h1>
          <p className="text-l mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            A planned 72 MW peaking run-of-river project on the Seti River in Bajhang, Nepal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button asChild
              size="lg"
              className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:shadow-xl "
            >
              <a href="#project">Explore the Project</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white bg-transparent hover:bg-white hover:text-[#1B0738] font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-200"
            >
              <a href="#facts">Key Figures</a>
            </Button>
          </div>
        </div>
        {slides.length>1 && <div className="absolute bottom-5 flex items-center gap-1 text-white rounded-full bg-black/40 px-2">
          {current.ad && <button className="px-2 text-sm font-semibold" onClick={()=>move(1)}>Skip</button>}
          <button aria-label="Previous slide" className="p-2" onClick={()=>move(-1)}><ChevronLeft/></button>
          {slides.map((s,i)=><button key={s.id} aria-label={"Slide "+(i+1)} aria-current={index===i} onClick={()=>setIndex(i)} className="px-1 py-4">
            <span className={"block rounded-full h-2 w-2 "+(i===index?"bg-law-gold":"bg-white/70")}/>
          </button>)}
          <button aria-label="Next slide" className="p-2" onClick={()=>move(1)}><ChevronRight/></button>
          <button aria-label={paused?"Play":"Pause"} className="p-2" onClick={()=>setPaused(!paused)}>{paused?<Play size={18}/>:<Pause size={18}/>}</button>
        </div>}
      </section>

      {/* Stats Section */}
      <section id="facts" className="py-16" style={{ backgroundColor: "#D4AE36" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100} // optional staggered delay
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-royal-blue rounded-full flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-law-gold" />
                  </div>
                </div>
                <h3 className="text-4xl font-bold text-royal-blue mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-700 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section id="project" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue">
                About the Project
              </h2>
              <p className="text-l text-gray-600 leading-relaxed">
                Mata Malika Energy Multiple Private Limited plans to harness the Seti River in Thalara, Bajhang, to supply Nepal's national grid. The project is expected to generate 448.35 GWh of electricity each year.
              </p>
              <p className="text-l text-gray-600 leading-relaxed">
                When electricity demand is low, the project will store water for up to four hours of peak generation. Releasing that water when demand rises will help meet the needs of homes and businesses across Nepal.
              </p>
              <Button asChild
                size="lg"
                className="bg-law-gold hover:bg-law-gold/90 text-royal-blue font-semibold px-8 py-4"
              >
                <a href="#infrastructure">Explore Infrastructure</a>
              </Button>
            </div>
            <div className="relative">
              <img
                src={survey} loading="lazy"
                alt="Survey equipment beside the Seti River corridor in Bajhang"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-royal-blue/10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section id="infrastructure" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-4xl font-serif font-bold text-royal-blue mb-6">
              Project Infrastructure
            </h2>
            <p className="text-l text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From the river intake to the national grid, three systems will work together to generate and deliver electricity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {systems.map((area, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-royal-blue rounded-full flex items-center justify-center group-hover:bg-law-gold transition-colors duration-300">
                      <area.icon className="w-10 h-10 text-law-gold group-hover:text-royal-blue transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-royal-blue mb-4">
                    {area.title}
                  </h3>
                  <p className="text-l text-gray-600 mb-6 leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-royal-blue hover:bg-royal-blue/90 text-white font-semibold px-8 py-4"
            >
              <a href="#contact">Contact the Project Team</a>
            </Button>
          </div>
        </div>
      </section>
      <section id="gallery" className="bg-stone-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl font-bold text-royal-blue text-center mb-10">Gallery</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {photos.map((alt,i)=>{
              const url = "/media/meeting-"+(i+1)+".jpeg";
              return <a href={url} key={url} target="_blank" rel="noreferrer">
                <img src={url} alt={alt} loading="lazy" className="w-full aspect-video object-cover rounded-lg shadow-md"/>
              </a>
            })}
            {[5,6].map(n=><video key={n} controls playsInline preload="metadata" aria-label={"Gallery video "+(n-4)}
              src={"/media/meeting-"+n+".mp4"} className="w-full aspect-video bg-black rounded-lg shadow-md"/>)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
