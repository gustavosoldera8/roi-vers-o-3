
import React from "react";

export default function App() {
  const styles = {
    bg: { background: '#0B1220', minHeight: '100vh', color: 'white', padding: 24, fontFamily: 'Arial' },
    card: { background: '#111827', borderRadius: 16, padding: 20, marginBottom: 20, boxShadow: '0 4px 20px rgba(0,0,0,0.25)' },
    input: { width: '100%', padding: 12, borderRadius: 10, border: '1px solid #374151', background: '#1F2937', color: 'white', marginTop: 8, marginBottom: 12 },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 },
    green: { color: '#00E676' }
  }

  const [veiculos, setVeiculos] = React.useState(40)
  const [custoVeiculo, setCustoVeiculo] = React.useState(3000)
  const [combustivel, setCombustivel] = React.useState(6.4)
  const [kmLitro, setKmLitro] = React.useState(5)
  const [salario, setSalario] = React.useState(5000)
  const [horas, setHoras] = React.useState(3)
  const [kmDia, setKmDia] = React.useState(200)
  const [dias, setDias] = React.useState(22)
  const [mensalidade, setMensalidade] = React.useState(2800)
  const [implantacao, setImplantacao] = React.useState(5000)

  const custoVeiculosAtual = veiculos * custoVeiculo
  const combustivelAtual = ((veiculos * kmDia * dias) / kmLitro) * combustivel
  const roteirizacaoAtual = salario * horas * 0.125

  const totalAtual = custoVeiculosAtual + combustivelAtual + roteirizacaoAtual

  const totalLevoutec =
    (custoVeiculosAtual * 0.9) +
    (combustivelAtual * 0.9) +
    (roteirizacaoAtual * 0.25) +
    mensalidade

  const economiaMensal = totalAtual - totalLevoutec
  const economiaAnual = economiaMensal * 12

  const roi = implantacao > 0 ? ((economiaAnual - implantacao) / implantacao) * 100 : 0
  const payback = economiaMensal > 0 ? implantacao / economiaMensal : 0

  const brl = (v) => v.toLocaleString('pt-BR',{minimumFractionDigits:2})

  return (
    <div style={styles.bg}>
      <div style={{...styles.card, border:'1px solid #00E676'}}>
        <h1 style={{fontSize:42, margin:0, color:'#00E676'}}>LEVOUTEC • ROI EXECUTIVO V3</h1>
        <p style={{opacity:0.8}}>Simulador comercial estratégico Levoutec.</p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'380px 1fr', gap:20}}>
        <div style={styles.card}>
          <h2 style={styles.green}>Dados Operacionais</h2>

          <label>Quantidade veículos</label>
          <input style={styles.input} value={veiculos} onChange={e=>setVeiculos(Number(e.target.value))} />

          <label>Custo por veículo</label>
          <input style={styles.input} value={custoVeiculo} onChange={e=>setCustoVeiculo(Number(e.target.value))} />

          <label>Valor combustível</label>
          <input style={styles.input} value={combustivel} onChange={e=>setCombustivel(Number(e.target.value))} />

          <label>Consumo km/l</label>
          <input style={styles.input} value={kmLitro} onChange={e=>setKmLitro(Number(e.target.value))} />

          <label>Salário roteirizador</label>
          <input style={styles.input} value={salario} onChange={e=>setSalario(Number(e.target.value))} />

          <label>Horas roteirização manual</label>
          <input style={styles.input} value={horas} onChange={e=>setHoras(Number(e.target.value))} />

          <label>KM por veículo/dia</label>
          <input style={styles.input} value={kmDia} onChange={e=>setKmDia(Number(e.target.value))} />

          <label>Dias úteis</label>
          <input style={styles.input} value={dias} onChange={e=>setDias(Number(e.target.value))} />

          <label>Mensalidade Levoutec</label>
          <input style={styles.input} value={mensalidade} onChange={e=>setMensalidade(Number(e.target.value))} />

          <label>Implantação / Setup</label>
          <input style={styles.input} value={implantacao} onChange={e=>setImplantacao(Number(e.target.value))} />
        </div>

        <div>
          <div style={styles.grid}>
            <div style={styles.card}>
              <h3>Economia Mensal</h3>
              <h1 style={styles.green}>R$ {brl(economiaMensal)}</h1>
            </div>

            <div style={styles.card}>
              <h3>Economia Anual</h3>
              <h1 style={styles.green}>R$ {brl(economiaAnual)}</h1>
            </div>

            <div style={styles.card}>
              <h3>ROI</h3>
              <h1 style={styles.green}>{roi.toFixed(0)}%</h1>
            </div>

            <div style={styles.card}>
              <h3>Payback</h3>
              <h1 style={styles.green}>{payback.toFixed(1)} meses</h1>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.green}>Resumo Executivo</h2>

            <div style={styles.grid}>
              <div>
                <p>Custo Atual: <strong>R$ {brl(totalAtual)}</strong></p>
                <p>Custo Levoutec: <strong>R$ {brl(totalLevoutec)}</strong></p>
                <p>Economia Mensal: <strong>R$ {brl(economiaMensal)}</strong></p>
              </div>

              <div>
                <p>Economia Anual: <strong>R$ {brl(economiaAnual)}</strong></p>
                <p>ROI Anual: <strong>{roi.toFixed(0)}%</strong></p>
                <p>Payback: <strong>{payback.toFixed(1)} meses</strong></p>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.green}>Comparativo Operacional</h2>

            <div style={{display:'flex', alignItems:'end', gap:40, height:300, marginTop:30}}>
              <div style={{flex:1}}>
                <div style={{height:(totalAtual/1500), background:'#EF4444', borderRadius:12}}></div>
                <p style={{textAlign:'center'}}>Atual</p>
              </div>

              <div style={{flex:1}}>
                <div style={{height:(totalLevoutec/1500), background:'#00E676', borderRadius:12}}></div>
                <p style={{textAlign:'center'}}>Levoutec</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
