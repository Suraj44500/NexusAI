import Hero from '../components/Hero';
import Features from '../components/Features';
import Newsletter from '../components/Newsletter';

export default function Home() {
  return (
    <div style={{marginTop:"80px"}}>
      <Hero />
      <Features />
      <Newsletter />
    </div>
  );
}
