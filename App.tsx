import React, { useState, useEffect, useCallback } from 'react';
import type { Agent, Task, ContentPiece } from './types';
import { TaskStatus } from './types';
import { AGENTS, PLATFORM_COMPLIANCE_DATA } from './constants';
import AgentCard from './components/AgentCard';
import TaskPipeline from './components/TaskPipeline';
import ContentReviewItem from './components/ContentReviewItem';
import PlatformComplianceCard from './components/PlatformComplianceCard';

const initialTasks: Task[] = AGENTS.map((agent, index) => ({
    id: index,
    title: `Task for ${agent.role}`,
    agentId: agent.id,
    status: TaskStatus.PENDING,
}));

const App: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [activeTaskIndex, setActiveTaskIndex] = useState<number | null>(null);
    const [contentForReview, setContentForReview] = useState<ContentPiece[]>([]);
    const [isWorkflowRunning, setIsWorkflowRunning] = useState(false);
    const [nextContentId, setNextContentId] = useState(1);
    
    const resetWorkflow = useCallback(() => {
        setIsWorkflowRunning(false);
        setActiveTaskIndex(null);
        // A brief delay to show 100% completion before resetting tasks
        setTimeout(() => {
            setTasks(initialTasks);
        }, 500);
    }, []);

    useEffect(() => {
        if (isWorkflowRunning && activeTaskIndex !== null && activeTaskIndex < tasks.length) {
            const currentTask = tasks[activeTaskIndex];
            
            // Set current task to IN_PROGRESS
            setTasks(prevTasks => prevTasks.map(t => t.id === currentTask.id ? { ...t, status: TaskStatus.IN_PROGRESS } : t));

            const timeout = setTimeout(() => {
                 // Set current task to COMPLETED
                setTasks(prevTasks => prevTasks.map(t => t.id === currentTask.id ? { ...t, status: TaskStatus.COMPLETED } : t));
                
                // Move to next task
                const nextIndex = activeTaskIndex + 1;
                if (nextIndex < tasks.length) {
                    setActiveTaskIndex(nextIndex);
                } else {
                    // Workflow finished
                    const newContent: ContentPiece = {
                        id: nextContentId,
                        title: `Novi Blog Post #${nextContentId}: "Budućnost AI Agenata"`,
                        platform: 'Veb-sajt/Blog',
                        content: `Ovo je generisani nacrt sadržaja. Agent Istraživač Trendova je identifikovao ključne teme. Strateg Sadržaja je definisao strukturu. Kopirajter je napisao tekst, a SEO Specijalista ga je optimizovao. Molimo pregledajte i odobrite za objavu.`,
                        status: TaskStatus.REVIEW,
                    };
                    setContentForReview(prev => [newContent, ...prev]);
                    setNextContentId(prev => prev + 1);
                    resetWorkflow();
                }
            }, 1500); // Simulate agent work time
            
            return () => clearTimeout(timeout);
        }
    }, [isWorkflowRunning, activeTaskIndex, tasks.length, nextContentId, resetWorkflow]);


    const handleStartWorkflow = () => {
        if (isWorkflowRunning) return;
        
        // Reset tasks before starting
        setTasks(initialTasks);
        
        setIsWorkflowRunning(true);
        setActiveTaskIndex(0);
    };

    const handleApproveContent = (id: number) => {
        setContentForReview(prev => 
            prev.map(item => 
                item.id === id ? { ...item, status: TaskStatus.APPROVED } : item
            )
        );
    };

    const completedTasks = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
    const progressPercentage = tasks.length > 0 ? (completedTasks / tasks.length) * 100 : 0;

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
                        AI Content Crew Dashboard
                    </h1>
                    <p className="mt-4 text-lg text-gray-400">
                        Upravljajte i vizualizujte vaš tim autonomnih AI agenata.
                    </p>
                </header>

                <main className="space-y-12">
                    {/* Agents Section */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6 border-l-4 border-indigo-500 pl-4">Agenti Tima</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                            {AGENTS.map(agent => <AgentCard key={agent.id} agent={agent} />)}
                        </div>
                    </section>
                    
                    {/* Workflow Section */}
                    <section>
                         <h2 className="text-3xl font-bold mb-6 border-l-4 border-indigo-500 pl-4">Simulacija Procesa</h2>
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
                            <TaskPipeline tasks={tasks} activeTask={activeTaskIndex} />
                            
                            <div className="mt-8">
                                <div className="flex justify-between mb-2">
                                    <span className="text-base font-medium text-indigo-300">Napredak</span>
                                    <span className="text-sm font-medium text-indigo-300">{`${completedTasks} / ${tasks.length} koraka`}</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-2.5">
                                    <div 
                                        className="bg-indigo-500 h-2.5 rounded-full transition-all duration-500 ease-out" 
                                        style={{ width: `${progressPercentage}%` }}>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center mt-8">
                                <button 
                                    onClick={handleStartWorkflow}
                                    disabled={isWorkflowRunning}
                                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                                >
                                    {isWorkflowRunning ? 'Proces u toku...' : 'Pokreni Novi Tok Posla'}
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Content Review Section */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6 border-l-4 border-yellow-500 pl-4">Sadržaj za Pregled (HITL)</h2>
                        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 max-h-96 overflow-y-auto">
                            {contentForReview.length > 0 ? (
                                contentForReview.map(item => (
                                    <ContentReviewItem key={item.id} item={item} onApprove={handleApproveContent} />
                                ))
                            ) : (
                                <p className="text-gray-500 text-center py-8">Nema sadržaja za pregled. Pokrenite tok posla da generišete novi sadržaj.</p>
                            )}
                        </div>
                    </section>

                    {/* Platform Compliance Section */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6 border-l-4 border-purple-500 pl-4">Pravila Platformi</h2>
                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {PLATFORM_COMPLIANCE_DATA.map(platform => <PlatformComplianceCard key={platform.name} platform={platform} />)}
                        </div>
                    </section>
                </main>

                <footer className="text-center mt-12 py-6 border-t border-gray-800">
                    <p className="text-gray-500">
                        Powered by CrewAI, Ollama & React. Izgrađeno sa ljubavlju.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default App;