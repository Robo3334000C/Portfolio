import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
    Search,
    User,
    Briefcase,
    Mail,
    FileText,
    Moon,
    Sun,
    Laptop,
    Github,
    Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const { setTheme, theme } = useTheme();

    // Toggle the menu when ⌘K is pressed
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const runCommand = (command: () => void) => {
        setOpen(false);
        command();
    };

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 backdrop-blur-sm bg-black/40">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="w-full max-w-[640px] overflow-hidden rounded-xl border border-white/10 bg-zinc-900/90 shadow-2xl glass"
                    >
                        <Command className="flex flex-col h-full">
                            <div className="flex items-center border-b border-white/10 px-4">
                                <Search className="mr-2 h-4 w-4 text-zinc-400 shrink-0" />
                                <Command.Input
                                    placeholder="Search commands (e.g., 'projects', 'theme')..."
                                    className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-zinc-500 text-white"
                                />
                            </div>
                            <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
                                <Command.Empty className="py-6 text-center text-sm text-zinc-500">
                                    No results found.
                                </Command.Empty>

                                <Command.Group heading="Navigation" className="px-2 text-[10px] font-medium uppercase tracking-wider text-zinc-500 mb-2 mt-2">
                                    <Item onSelect={() => runCommand(() => window.location.hash = "#home")}>
                                        <Rocket className="mr-2 h-4 w-4" />
                                        <span>Home</span>
                                        <kbd className="ml-auto text-[10px] font-sans font-medium text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded border border-white/5">G H</kbd>
                                    </Item>
                                    <Item onSelect={() => runCommand(() => window.location.hash = "#projects")}>
                                        <Briefcase className="mr-2 h-4 w-4" />
                                        <span>Projects</span>
                                        <kbd className="ml-auto text-[10px] font-sans font-medium text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded border border-white/5">G P</kbd>
                                    </Item>
                                    <Item onSelect={() => runCommand(() => window.location.hash = "#resume")}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        <span>Resume</span>
                                        <kbd className="ml-auto text-[10px] font-sans font-medium text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded border border-white/5">G R</kbd>
                                    </Item>
                                    <Item onSelect={() => runCommand(() => window.location.hash = "#contact")}>
                                        <Mail className="mr-2 h-4 w-4" />
                                        <span>Contact</span>
                                        <kbd className="ml-auto text-[10px] font-sans font-medium text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded border border-white/5">G C</kbd>
                                    </Item>
                                </Command.Group>

                                <Command.Separator className="h-[1px] bg-white/5 my-2" />

                                <Command.Group heading="Settings" className="px-2 text-[10px] font-medium uppercase tracking-wider text-zinc-500 mb-2">
                                    <Item onSelect={() => runCommand(() => setTheme("light"))}>
                                        <Sun className="mr-2 h-4 w-4" />
                                        <span>Light Mode</span>
                                    </Item>
                                    <Item onSelect={() => runCommand(() => setTheme("dark"))}>
                                        <Moon className="mr-2 h-4 w-4" />
                                        <span>Dark Mode</span>
                                    </Item>
                                    <Item onSelect={() => runCommand(() => setTheme("system"))}>
                                        <Laptop className="mr-2 h-4 w-4" />
                                        <span>System Theme</span>
                                    </Item>
                                </Command.Group>

                                <Command.Separator className="h-[1px] bg-white/5 my-2" />

                                <Command.Group heading="Links" className="px-2 text-[10px] font-medium uppercase tracking-wider text-zinc-500 mb-2">
                                    <Item onSelect={() => runCommand(() => window.open("https://github.com", "_blank"))}>
                                        <Github className="mr-2 h-4 w-4" />
                                        <span>Source Code</span>
                                    </Item>
                                </Command.Group>
                            </Command.List>
                        </Command>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

function Item({ children, onSelect }: { children: React.ReactNode; onSelect?: () => void }) {
    return (
        <Command.Item
            onSelect={onSelect}
            className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-zinc-300 outline-none transition-colors hover:bg-white/5 aria-selected:bg-white/10 aria-selected:text-white"
        >
            {children}
        </Command.Item>
    );
}
