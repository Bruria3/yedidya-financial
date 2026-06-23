import { ChatProvider } from './context/ChatContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Options from './components/Options';
import Tools from './components/Tools';
import Quiz from './components/Quiz';
import FAQ from './components/FAQ';
import Glossary from './components/Glossary';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

export default function App() {
  return (
    <ChatProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Options />
        <Tools />
        <Quiz />
        <FAQ />
        <Glossary />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </ChatProvider>
  );
}
