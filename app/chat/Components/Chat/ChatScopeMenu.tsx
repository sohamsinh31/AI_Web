import React from 'react';
import { FaCheck, FaChevronDown, FaGlobe, FaUniversity } from 'react-icons/fa';
import { MenuSkeleton } from './ChatSkeletons';
import { ChatTheme, ModelFeatureData } from './types';

interface ChatScopeMenuProps {
    theme: ChatTheme;
    isDark: boolean;
    isOpen: boolean;
    isLoading: boolean;
    modelFeatures: ModelFeatureData;
    selectedScope: number | null;
    selectedModel: number | null;
    selectedFeatures: number[];
    onToggle: () => void;
    onSelectScope: (scopeId: number) => void;
    onSelectModel: (modelId: number, modelName: string) => void;
    onToggleFeature: (featureId: number) => void;
}

const ChatScopeMenu: React.FC<ChatScopeMenuProps> = ({
    theme,
    isDark,
    isOpen,
    isLoading,
    modelFeatures,
    selectedScope,
    selectedModel,
    selectedFeatures,
    onToggle,
    onSelectScope,
    onSelectModel,
    onToggleFeature
}) => (
    <div className="relative block shrink-0">
        <button
            type="button"
            onClick={onToggle}
            className="flex items-center justify-between gap-1.5 rounded-full border px-2.5 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-black/5 dark:hover:bg-white/5 sm:px-3"
            style={{
                color: theme.text,
                background: isDark ? '#262626' : '#f8fafc',
                borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'
            }}
        >
            <div className="flex items-center gap-1.5 whitespace-nowrap">
                {selectedScope === 1 ? <FaGlobe size={14} /> : <FaUniversity size={14} />}
            </div>
            <FaChevronDown
                size={10}
                className={`transition-transform duration-200 sm:ml-1 sm:size-3 ${isOpen ? 'rotate-180' : ''}`}
            />
        </button>

        {isOpen && (
            <div
                className="absolute bottom-[calc(100%+10px)] left-0 z-50 max-h-[min(70vh,520px)] w-60 overflow-y-auto overscroll-contain rounded-2xl border shadow-2xl"
                style={{
                    background: isDark ? '#2b2b2b' : '#ffffff',
                    borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                    color: theme.text
                }}
            >
                {isLoading ? (
                    <MenuSkeleton />
                ) : (
                    <div className="p-2">
                        {modelFeatures?.scopes && modelFeatures.scopes.length > 0 && (
                            <>
                                <div className="my-2 h-px w-full" style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }} />
                                <div className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase opacity-60">Scopes</div>
                                {modelFeatures.scopes.map((scope: any) => (
                                    <button
                                        key={scope.scopeid}
                                        onClick={() => onSelectScope(scope.scopeid)}
                                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${selectedScope === scope.scopeid ? 'bg-black/5 dark:bg-white/10' : ''}`}
                                    >
                                        <span>{scope.scopename}</span>
                                        {selectedScope === scope.scopeid && <FaCheck size={12} className="text-blue-500" />}
                                    </button>
                                ))}
                            </>
                        )}

                        {modelFeatures?.features && modelFeatures.features.length > 0 && (
                            <>
                                <div className="my-2 h-px w-full" style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }} />
                                <div className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase opacity-60">Features</div>
                                {modelFeatures.features.map((feature: any) => (
                                    <button
                                        key={feature.featureid}
                                        onClick={() => onToggleFeature(feature.featureid)}
                                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${selectedFeatures.includes(feature.featureid) ? 'bg-black/5 dark:bg-white/10' : ''}`}
                                    >
                                        <div className="flex flex-col">
                                            <span>{feature.featurename}</span>
                                            {feature.description && <span className="text-[11px] opacity-60">{feature.description}</span>}
                                        </div>
                                        {selectedFeatures.includes(feature.featureid) && <FaCheck size={12} className="text-blue-500" />}
                                    </button>
                                ))}
                            </>
                        )}

                        {modelFeatures?.models && modelFeatures.models.length > 0 && (
                            <>
                                <div className="my-2 h-px w-full" style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }} />
                                <div className="px-3 pb-1 pt-1 text-[11px] font-semibold uppercase opacity-60">Models</div>
                                {modelFeatures.models.map((model: any) => (
                                    <button
                                        key={model.c_modelid}
                                        onClick={() => onSelectModel(model.c_modelid, model.c_modelname)}
                                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-black/5 dark:hover:bg-white/10 ${selectedModel === model.c_modelid ? 'bg-black/5 dark:bg-white/10' : ''}`}
                                    >
                                        <span>{model.c_modelname}</span>
                                        {selectedModel === model.c_modelid && <FaCheck size={12} className="text-blue-500" />}
                                    </button>
                                ))}
                            </>
                        )}
                    </div>
                )}
            </div>
        )}
    </div>
);

export default ChatScopeMenu;

