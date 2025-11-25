import { Compass, Instagram, Twitter, Facebook } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="border-t border-border/40 bg-white mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Logo & Description */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-[#8B5E3C] p-2">
                                <Compass className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-[#8B5E3C]">
                                Safarnama
                            </span>
                        </div>
                        <p className="text-sm text-[#8B5E3C]/80">
                            Your journey, your story. Share and explore travel experiences from around the world.
                        </p>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h3 className="font-semibold text-[#8B5E3C] mb-3">Explore</h3>
                        <ul className="space-y-2 text-sm text-[#8B5E3C]/80">
                            <li>
                                <Link href="/" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/destinations" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">
                                    Destinations
                                </Link>
                            </li>
                            <li>
                                <Link href="/profile" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">
                                    Profile
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-semibold text-[#8B5E3C] mb-3">Company</h3>
                        <ul className="space-y-2 text-sm text-[#8B5E3C]/80">
                            <li><a href="#" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">About Us</a></li>
                            <li><a href="#" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">Contact</a></li>
                            <li><a href="#" className="hover:text-white hover:bg-[#8B5E3C] px-2 py-1 rounded transition-all">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Social Icons */}
                    <div>
                        <h3 className="font-semibold text-[#8B5E3C] mb-3">Follow Us</h3>
                        <div className="flex gap-3">
                            <a
                                href="#"
                                className="p-2 rounded-lg bg-[#8B5E3C]/10 transition-all shadow-none hover:shadow-[0_4px_6px_rgba(139,94,60,0.5)]"
                            >
                                <Instagram className="h-5 w-5 text-[#8B5E3C]" />
                            </a>
                            <a
                                href="#"
                                className="p-2 rounded-lg bg-[#8B5E3C]/10 transition-all shadow-none hover:shadow-[0_4px_6px_rgba(139,94,60,0.5)]"
                            >
                                <Twitter className="h-5 w-5 text-[#8B5E3C]" />
                            </a>
                            <a
                                href="#"
                                className="p-2 rounded-lg bg-[#8B5E3C]/10 transition-all shadow-none hover:shadow-[0_4px_6px_rgba(139,94,60,0.5)]"
                            >
                                <Facebook className="h-5 w-5 text-[#8B5E3C]" />
                            </a>
                        </div>

                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-8 pt-6 border-t border-border/40 text-center text-sm text-[#8B5E3C]/80">
                    <p>&copy; {new Date().getFullYear()} Safarnama. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
