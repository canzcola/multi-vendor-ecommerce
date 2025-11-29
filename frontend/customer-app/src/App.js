import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import Footer from './components/Footer';
import CategoryBar from './components/CategoryBar'; // 🔑 استيراد الشريط
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <>
      <Header />
      <CategoryBar /> {/* 🔑 وضع الشريط هنا */}
      <main className='py-3'>
        <Container>
          {/* 🔑 هنا يتم عرض الشاشة المناسبة للمسار المحدد في index.js */}
          <Outlet /> 
        </Container>
      </main>
      <Footer />
      <ToastContainer />
    </>
  );
};

export default App;
