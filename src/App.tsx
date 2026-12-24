import Header from '@/components/Header.js';
import Footer from '@/components/Footer.js';

const App = () => {
  return (
    <div className="flex flex-col min-h-svh">
      <Header />
      <main className="flex-1"></main>
      <Footer />
    </div>
  );
};

export default App;
