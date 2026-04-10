import Hero        from './components/Hero';
import Facts       from './components/Facts';
import Timeline    from './components/Timeline';
import QuoteBanner from './components/QuoteBanner';
import Varieties   from './components/Varieties';
import Quiz        from './components/Quiz';
import Footer      from './components/Footer';

export default function App() {
  return (
    <div>
      <Hero />
      <Facts />
      <Timeline />
      <QuoteBanner />
      <Varieties />
      <Quiz />
      <Footer />
    </div>
  );
}
