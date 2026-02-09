import './App.css'

function App() {
  const handleAcesso = () => {
    alert("Iniciando conexão segura. O sistema EMPATHIA™ está preparando seu acolhimento.");
  };

  return (
    <div className="container-empathia">
      <header>
        <h1>SISTEMA EMPATHIA™</h1>
        <p style={{ letterSpacing: '2px' }}>MFRGS INOVAÇÕES | Missão 5</p>
      </header>

      <div className="box-acolhimento">
        <h2 style={{ fontWeight: '400' }}>Bem-vindo à Fábrica de Gratidão</h2>
        <p style={{ fontStyle: 'italic', marginTop: '20px' }}>
          "Esperei com paciência no Senhor..." - Salmo 40
        </p>
        
        <button className="botao-checkout" onClick={handleAcesso}>
          ACESSAR SISTEMA - R$ 75,00
        </button>
      </div>

      <footer style={{ marginTop: '40px', fontSize: '0.7rem', opacity: 0.6 }}>
        <p>© 2026 MFRGS INOVAÇÕES - Sentinela em Estado Pronto</p>
      </footer>
    </div>
  )
}

export default App