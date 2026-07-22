
import { Layout } from 'antd';
import Dashboard from './pages/Dashboard';
const { Header, Content, Footer } = Layout;
function App() {


  return (
    <Layout style={{ backgroundColor: "#6d9feb" }}>
      <Header ><h1>Sistema de Gestión de Proyectos</h1></Header>
      <Content style={{ margin: '20px', padding: '24px' }}>

        <Dashboard />
      </Content>

      <Footer > Hola, este es mi proyecto</Footer>
    </Layout  >
  )
}
export default App
