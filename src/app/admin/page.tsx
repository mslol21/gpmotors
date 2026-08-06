'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { GPMotorsLogo } from '@/components/brand/GPMotorsLogo';
import { MOCK_VEHICLES } from '@/data/vehicles';
import { Vehicle, VehicleStatus } from '@/types/vehicle';
import {
  LayoutDashboard,
  Car,
  Users,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  ChevronLeft,
  Search,
  Filter,
  ArrowUpRight,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'leads' | 'analytics'>('inventory');
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);
  const [statusFilter, setStatusFilter] = useState<string>('Todos');

  // Simulated Lead inbox
  const mockLeads = [
    { id: 'lead-101', name: 'Carlos Eduardo', phone: '(11) 98765-4321', vehicle: 'BMW 320i M Sport', type: 'Compra', status: 'Novo', date: 'Hoje às 14:32' },
    { id: 'lead-102', name: 'Mariana Silva', phone: '(11) 97654-3210', vehicle: 'Jeep Compass Limited', type: 'Compra', status: 'Em Atendimento', date: 'Hoje às 11:15' },
    { id: 'lead-103', name: 'Roberto Santos', phone: '(21) 99887-6655', vehicle: 'Toyota Corolla XEi', type: 'Venda (Avaliação)', status: 'Novo', date: 'Ontem às 18:40' },
    { id: 'lead-104', name: 'Fernanda Lima', phone: '(31) 98877-5544', vehicle: 'Porsche 911 Carrera S', type: 'Compra', status: 'Concluído', date: '04/08/2026' },
  ];

  const handleStatusChange = (id: string, newStatus: VehicleStatus) => {
    setVehicles(prev =>
      prev.map(v => (v.id === id ? { ...v, status: newStatus } : v))
    );
  };

  const handleDeleteVehicle = (id: string) => {
    if (confirm('Tem certeza que deseja remover este veículo do estoque?')) {
      setVehicles(prev => prev.filter(v => v.id !== id));
    }
  };

  const filteredVehicles = vehicles.filter(v => {
    if (statusFilter === 'Todos') return true;
    return v.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans">
      {/* Admin Top Navigation Bar */}
      <header className="bg-[#0B0B0B] border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <GPMotorsLogo size="sm" />
          </Link>
          <span className="px-2.5 py-1 rounded bg-[#E50914]/20 border border-[#E50914]/40 text-[10px] font-bold text-[#E50914] uppercase font-mono">
            Painel Admin Mock
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs text-[#C9C9C9] hover:text-white px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Site</span>
          </Link>
          <div className="w-8 h-8 rounded-full bg-[#E50914] text-white flex items-center justify-center font-bold text-xs">
            GP
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-[#0B0B0B] border-r border-white/10 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'inventory'
                ? 'bg-[#E50914] text-white red-glow'
                : 'text-[#C9C9C9] hover:text-white hover:bg-white/5'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Estoque & Veículos</span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'leads'
                ? 'bg-[#E50914] text-white red-glow'
                : 'text-[#C9C9C9] hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4" />
              <span>Leads & Contatos</span>
            </div>
            <span className="w-5 h-5 rounded-full bg-white/20 text-white text-[10px] flex items-center justify-center">
              4
            </span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'analytics'
                ? 'bg-[#E50914] text-white red-glow'
                : 'text-[#C9C9C9] hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Métricas & Métricas</span>
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 sm:p-8 bg-[#050505] overflow-y-auto">
          
          {/* TAB 1: INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h1 className="text-2xl font-black uppercase text-white">Gestão de Estocagem</h1>
                  <p className="text-xs text-[#C9C9C9]">Cadastre, altere preços e controle a disponibilidade dos veículos.</p>
                </div>

                <button
                  onClick={() => alert('Simulação de cadastro: Formulário de inclusão de veículos no banco de dados.')}
                  className="px-4 py-2.5 rounded-xl bg-[#E50914] text-white text-xs font-bold uppercase flex items-center gap-2 red-glow active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Cadastrar Veículo</span>
                </button>
              </div>

              {/* Status Filter Pills */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/50 uppercase tracking-wider mr-2">Status:</span>
                {['Todos', 'Disponível', 'Reservado', 'Vendido'].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      statusFilter === st
                        ? 'bg-white text-black'
                        : 'bg-white/5 text-[#C9C9C9] hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Inventory Table */}
              <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[#C9C9C9]">
                    <thead className="bg-[#151515] text-white uppercase font-bold border-b border-white/10">
                      <tr>
                        <th className="p-4">Veículo</th>
                        <th className="p-4">Ano</th>
                        <th className="p-4">Preço</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredVehicles.map(v => (
                        <tr key={v.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4 flex items-center gap-3">
                            <img src={v.mainImage} alt={v.model} className="w-12 h-12 rounded-lg object-cover" />
                            <div>
                              <span className="font-bold text-white block">{v.brand} {v.model}</span>
                              <span className="text-[10px] text-white/50">{v.version}</span>
                            </div>
                          </td>
                          <td className="p-4 font-semibold text-white">{v.year}</td>
                          <td className="p-4 font-extrabold text-white">
                            R$ {v.price.toLocaleString('pt-BR')}
                          </td>
                          <td className="p-4">
                            <select
                              value={v.status}
                              onChange={(e) => handleStatusChange(v.id, e.target.value as VehicleStatus)}
                              className={`bg-[#151515] border rounded-lg px-2.5 py-1 text-xs font-bold focus:outline-none ${
                                v.status === 'Disponível'
                                  ? 'text-emerald-400 border-emerald-500/40'
                                  : v.status === 'Reservado'
                                  ? 'text-yellow-400 border-yellow-500/40'
                                  : 'text-rose-400 border-rose-500/40'
                              }`}
                            >
                              <option value="Disponível">Disponível</option>
                              <option value="Reservado">Reservado</option>
                              <option value="Vendido">Vendido</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                href={`/veiculos/${v.slug}`}
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                                title="Ver no site"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => alert(`Editar ${v.model}`)}
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                                title="Editar"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteVehicle(v.id)}
                                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-[#E50914]"
                                title="Excluir"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: LEADS INBOX */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-white/10">
                <h1 className="text-2xl font-black uppercase text-white">Central de Leads & Contatos</h1>
                <p className="text-xs text-[#C9C9C9]">Interessados capturados pelo formulário de compra e avaliação de venda.</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {mockLeads.map((lead) => (
                  <div key={lead.id} className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-white">{lead.name}</span>
                        <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-[#E50914] font-bold uppercase">
                          {lead.type}
                        </span>
                      </div>
                      <p className="text-xs text-[#C9C9C9]">Veículo de interesse: <strong className="text-white">{lead.vehicle}</strong></p>
                      <span className="text-[10px] text-white/50 mt-1 block">WhatsApp: {lead.phone} • Received: {lead.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs px-3 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-bold">
                        {lead.status}
                      </span>

                      <a
                        href={`https://wa.me/55${lead.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-[#E50914] text-white text-xs font-bold uppercase flex items-center gap-1.5"
                      >
                        <span>Atender no WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ANALYTICS METRICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-white/10">
                <h1 className="text-2xl font-black uppercase text-white">Indicadores & Performance</h1>
                <p className="text-xs text-[#C9C9C9]">Métricas de acessos, visualizações do catálogo e contatos iniciados.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <span className="text-xs text-white/50 font-mono uppercase block">Acessos Únicos (Mês)</span>
                  <span className="text-3xl font-black text-white metallic-gradient mt-2 block">1.840</span>
                  <span className="text-[10px] text-emerald-400 font-bold mt-1 block">+24% vs mês anterior</span>
                </div>

                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <span className="text-xs text-white/50 font-mono uppercase block">Leads Gerados</span>
                  <span className="text-3xl font-black text-white metallic-gradient mt-2 block">42</span>
                  <span className="text-[10px] text-emerald-400 font-bold mt-1 block">+18% conversão no WhatsApp</span>
                </div>

                <div className="glass-card rounded-2xl p-6 border border-white/10">
                  <span className="text-xs text-white/50 font-mono uppercase block">Veículos em Estoque</span>
                  <span className="text-3xl font-black text-[#E50914] mt-2 block">{vehicles.length}</span>
                  <span className="text-[10px] text-white/50 font-bold mt-1 block">100% catalogados online</span>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
