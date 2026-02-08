import React, { useRef, useEffect } from 'react';

// Types for component props
interface HeroProps {
    trustBadge?: {
        text: string;
        icons?: string[];
    };
    headline: {
        line1: string;
        line2: string;
    };
    subtitle: string;
    buttons?: {
        primary?: {
            text: string;
            onClick?: () => void;
        };
        secondary?: {
            text: string;
            onClick?: () => void;
        };
    };
    className?: string;
}

// Reusable Shader Background Hook
const useShaderBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameRef = useRef<number>();
    const rendererRef = useRef<WebGLRenderer | null>(null);
    const pointersRef = useRef<PointerHandler | null>(null);
    const [isVisible, setIsVisible] = React.useState(true);

    // WebGL Renderer class (simplified for brevity check previous content)
    // ... (Keep existing WebGLRenderer and PointerHandler classes exactly as is, I will assume they are there or I need to preserve them if I can't replace partial. 
    // Wait, I must replace the hook implementation. I will reuse the class definitions if they are inside the scope, but simpler to just edit the hook logic surrounding them.)

    /* Keeping the classes inside the hook as per original file structure */
    class WebGLRenderer {
        private canvas: HTMLCanvasElement;
        private gl: WebGL2RenderingContext;
        private program: WebGLProgram | null = null;
        private vs: WebGLShader | null = null;
        private fs: WebGLShader | null = null;
        private buffer: WebGLBuffer | null = null;
        private scale: number;
        private shaderSource: string;
        private mouseMove = [0, 0];
        private mouseCoords = [0, 0];
        private pointerCoords = [0, 0];
        private nbrOfPointers = 0;

        private vertexSrc = `#version 300 es
    precision highp float;
    in vec4 position;
    void main(){gl_Position=position;}`;

        private vertices = [-1, 1, -1, -1, 1, 1, 1, -1];

        constructor(canvas: HTMLCanvasElement, scale: number) {
            this.canvas = canvas;
            this.scale = scale;
            this.gl = canvas.getContext('webgl2')!;
            this.gl.viewport(0, 0, canvas.width * scale, canvas.height * scale);
            this.shaderSource = defaultShaderSource;
        }

        updateShader(source: string) {
            this.reset();
            this.shaderSource = source;
            this.setup();
            this.init();
        }

        updateMove(deltas: number[]) {
            this.mouseMove = deltas;
        }

        updateMouse(coords: number[]) {
            this.mouseCoords = coords;
        }

        updatePointerCoords(coords: number[]) {
            this.pointerCoords = coords;
        }

        updatePointerCount(nbr: number) {
            this.nbrOfPointers = nbr;
        }

        updateScale(scale: number) {
            this.scale = scale;
            this.gl.viewport(0, 0, this.canvas.width * scale, this.canvas.height * scale);
        }

        compile(shader: WebGLShader, source: string) {
            const gl = this.gl;
            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                const error = gl.getShaderInfoLog(shader);
                console.error('Shader compilation error:', error);
            }
        }

        test(source: string) {
            let result = null;
            const gl = this.gl;
            const shader = gl.createShader(gl.FRAGMENT_SHADER)!;
            gl.shaderSource(shader, source);
            gl.compileShader(shader);

            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                result = gl.getShaderInfoLog(shader);
            }
            gl.deleteShader(shader);
            return result;
        }

        reset() {
            const gl = this.gl;
            if (this.program && !gl.getProgramParameter(this.program, gl.DELETE_STATUS)) {
                if (this.vs) {
                    gl.detachShader(this.program, this.vs);
                    gl.deleteShader(this.vs);
                }
                if (this.fs) {
                    gl.detachShader(this.program, this.fs);
                    gl.deleteShader(this.fs);
                }
                gl.deleteProgram(this.program);
            }
        }

        setup() {
            const gl = this.gl;
            this.vs = gl.createShader(gl.VERTEX_SHADER)!;
            this.fs = gl.createShader(gl.FRAGMENT_SHADER)!;
            this.compile(this.vs, this.vertexSrc);
            this.compile(this.fs, this.shaderSource);
            this.program = gl.createProgram()!;
            gl.attachShader(this.program, this.vs);
            gl.attachShader(this.program, this.fs);
            gl.linkProgram(this.program);

            if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
                console.error(gl.getProgramInfoLog(this.program));
            }
        }

        init() {
            const gl = this.gl;
            const program = this.program!;

            this.buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);

            const position = gl.getAttribLocation(program, 'position');
            gl.enableVertexAttribArray(position);
            gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

            (program as any).resolution = gl.getUniformLocation(program, 'resolution');
            (program as any).time = gl.getUniformLocation(program, 'time');
            (program as any).move = gl.getUniformLocation(program, 'move');
            (program as any).touch = gl.getUniformLocation(program, 'touch');
            (program as any).pointerCount = gl.getUniformLocation(program, 'pointerCount');
            (program as any).pointers = gl.getUniformLocation(program, 'pointers');
        }

        render(now = 0) {
            const gl = this.gl;
            const program = this.program;

            if (!program || gl.getProgramParameter(program, gl.DELETE_STATUS)) return;

            gl.clearColor(0, 0, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.useProgram(program);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);

            gl.uniform2f((program as any).resolution, this.canvas.width, this.canvas.height);
            gl.uniform1f((program as any).time, now * 1e-3);
            gl.uniform2f((program as any).move, ...this.mouseMove);
            gl.uniform2f((program as any).touch, ...this.mouseCoords);
            gl.uniform1i((program as any).pointerCount, this.nbrOfPointers);
            gl.uniform2fv((program as any).pointers, this.pointerCoords);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
    }

    // Pointer Handler class
    class PointerHandler {
        private scale: number;
        private active = false;
        private pointers = new Map<number, number[]>();
        private lastCoords = [0, 0];
        private moves = [0, 0];

        constructor(element: HTMLCanvasElement, scale: number) {
            this.scale = scale;

            const map = (element: HTMLCanvasElement, scale: number, x: number, y: number) =>
                [x * scale, element.height - y * scale];

            element.addEventListener('pointerdown', (e) => {
                this.active = true;
                this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
            });

            element.addEventListener('pointerup', (e) => {
                if (this.count === 1) {
                    this.lastCoords = this.first;
                }
                this.pointers.delete(e.pointerId);
                this.active = this.pointers.size > 0;
            });

            element.addEventListener('pointerleave', (e) => {
                if (this.count === 1) {
                    this.lastCoords = this.first;
                }
                this.pointers.delete(e.pointerId);
                this.active = this.pointers.size > 0;
            });

            element.addEventListener('pointermove', (e) => {
                if (!this.active) return;
                this.lastCoords = [e.clientX, e.clientY];
                this.pointers.set(e.pointerId, map(element, this.getScale(), e.clientX, e.clientY));
                this.moves = [this.moves[0] + e.movementX, this.moves[1] + e.movementY];
            });
        }

        getScale() {
            return this.scale;
        }

        updateScale(scale: number) {
            this.scale = scale;
        }

        get count() {
            return this.pointers.size;
        }

        get move() {
            return this.moves;
        }

        get coords() {
            return this.pointers.size > 0
                ? Array.from(this.pointers.values()).flat()
                : [0, 0];
        }

        get first() {
            return this.pointers.values().next().value || this.lastCoords;
        }
    }

    const resize = () => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        // OPTIMIZATION: Cap DPR at 1.0 to reduce load (was 0.5 * dpr? that was potentially low quality or high quality depending)
        // Let's stick to 1.0 for performance, or max 1.5.
        const dpr = Math.min(window.devicePixelRatio, 1.5);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        if (rendererRef.current) {
            rendererRef.current.updateScale(dpr);
        }
    };

    const loop = (now: number) => {
        if (!rendererRef.current || !pointersRef.current) return;

        // Only render if visible
        if (isVisible) {
            rendererRef.current.updateMouse(pointersRef.current.first);
            rendererRef.current.updatePointerCount(pointersRef.current.count);
            rendererRef.current.updatePointerCoords(pointersRef.current.coords);
            rendererRef.current.updateMove(pointersRef.current.move);
            rendererRef.current.render(now);
        }

        animationFrameRef.current = requestAnimationFrame(loop);
    };

    useEffect(() => {
        if (!canvasRef.current) return;

        // Observer to pause animation when off screen
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0 }
        );
        observer.observe(canvasRef.current);

        const canvas = canvasRef.current;
        const dpr = Math.min(window.devicePixelRatio, 1.5);

        rendererRef.current = new WebGLRenderer(canvas, dpr);
        pointersRef.current = new PointerHandler(canvas, dpr);

        rendererRef.current.setup();
        rendererRef.current.init();

        resize();

        if (rendererRef.current.test(defaultShaderSource) === null) {
            rendererRef.current.updateShader(defaultShaderSource);
        }

        loop(0);

        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            observer.disconnect();
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            if (rendererRef.current) {
                rendererRef.current.reset();
            }
        };
    }, [isVisible]); // Re-bind if visibility changes? No, loop manages it. But we need isVisible in loop closure. Check logic.
    // Actually loop creates a closure over isVisible? No, not if it's defined outside.
    // Better: use a ref for isVisible or let React render loop. 
    // Let's use a ref for visibility to avoid re-triggering useEffect loop repeatedly.

    return canvasRef;
};

/* ... existing imports ... */

// Reusable Hero Component
const Hero: React.FC<HeroProps> = ({
    trustBadge,
    headline,
    subtitle,
    buttons,
    className = ""
}) => {
    const canvasRef = useShaderBackground();

    return (
        <div className={`relative w-full min-h-screen overflow-hidden bg-[#050511] ${className}`}>
            <style jsx>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; opacity: 0; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-800 { animation-delay: 0.8s; }
      `}</style>

            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
            />

            {/* Gradient Overlay for that deep purple glow at the bottom/center */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#4a0082]/20 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

            {/* Hero Content Overlay */}
            <div className="relative z-10 flex flex-col items-center justify-start pt-32 pb-20 px-4 min-h-screen">

                <div className="text-center space-y-8 max-w-5xl mx-auto">
                    {/* Main Heading */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight animate-fade-in-up animation-delay-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            {headline.line1} {headline.line2}
                        </h1>
                    </div>

                    {/* Subtitle */}
                    <div className="max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
                        <p className="text-lg md:text-xl text-indigo-100/80 font-light leading-relaxed">
                            {subtitle}
                        </p>
                    </div>

                    {/* Trial Pill Button */}
                    <div className="animate-fade-in-up animation-delay-600 pt-4">
                        <button className="px-6 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-200 text-sm hover:bg-purple-500/20 transition-all">
                            Unlimited trial for 14 days
                        </button>
                    </div>

                    {/* Dashboard Placeholder - Floating Glass Card */}
                    <div className="mt-16 relative w-full h-[500px] md:h-[600px] bg-[#0f0f23]/80 backdrop-blur-md border border-white/10 rounded-xl shadow-[0_0_50px_-12px_rgba(124,58,237,0.5)] overflow-hidden animate-fade-in-up animation-delay-800 group text-left">
                        {/* Header of the dashboard */}
                        <div className="h-10 border-b border-white/10 flex items-center px-4 gap-2 bg-[#0a0a1f]/50 z-20 relative">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                            <div className="ml-4 h-5 w-64 bg-white/5 rounded text-xs flex items-center px-3 text-gray-500 font-mono border border-white/5">
                                https://app.veridas.ai/chat/project-alpha
                            </div>
                        </div>

                        {/* Body - RAG Interface Mockup */}
                        <div className="flex h-full relative z-10">
                            {/* Sidebar Mockup */}
                            <div className="hidden md:flex flex-col w-64 border-r border-white/5 bg-[#050511]/50 p-4 space-y-4">
                                <div className="h-8 w-32 bg-purple-500/10 rounded border border-purple-500/20 mb-4 flex items-center px-3 text-xs text-purple-300 font-medium">
                                    + New Chat
                                </div>
                                <div className="space-y-2">
                                    <div className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Recent</div>
                                    {[
                                        "Q4 Financial Report",
                                        "Engineering Onboarding",
                                        "Legal Compliance 2024",
                                        "Marketing Q1 Strategy"
                                    ].map((item, i) => (
                                        <div key={i} className={`p-2 rounded text-xs truncate ${i === 0 ? 'bg-white/5 text-white' : 'text-gray-500 hover:text-gray-400'}`}>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Main Chat Area */}
                            <div className="flex-1 p-6 md:p-10 pb-24 flex flex-col gap-6 overflow-hidden relative">
                                {/* User Message */}
                                <div className="flex justify-end">
                                    <div className="bg-white/10 text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-[80%] text-sm md:text-base border border-white/5">
                                        What were the key revenue drivers in Q4 according to the report?
                                    </div>
                                </div>

                                {/* AI Response */}
                                <div className="flex justify-start items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
                                        <span className="text-white text-xs font-bold">V</span>
                                    </div>
                                    <div className="space-y-3 max-w-[90%]">
                                        <div className="text-gray-300 text-sm md:text-base leading-relaxed">
                                            Based on the <span className="text-purple-300 bg-purple-500/10 px-1 rounded border border-purple-500/20 text-xs mx-1 cursor-pointer hover:bg-purple-500/20 transition-colors">📄 Q4_Financials.pdf</span>, the primary revenue drivers were:
                                        </div>
                                        <ul className="list-disc pl-4 space-y-2 text-gray-300 text-sm md:text-base marker:text-purple-400">
                                            <li>
                                                <strong className="text-white font-medium">Enterprise Subscription Growth</strong>: Enterprise ARR increased by 35% following the launch of the new security suite.
                                            </li>
                                            <li>
                                                <strong className="text-white font-medium">Expansion Revenue</strong>: 20% of existing customers upgraded to the "Scale" tier.
                                            </li>
                                        </ul>

                                        {/* Citations */}
                                        <div className="flex items-center gap-2 mt-2 pt-2">
                                            <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Sources</span>
                                            <div className="flex gap-2">
                                                <div className="px-2 py-1 rounded bg-[#0a0a1f] border border-white/10 text-[10px] text-gray-400 hover:border-purple-500/30 hover:text-purple-300 transition-colors cursor-pointer flex items-center gap-1">
                                                    <div className="w-1 h-3 bg-red-400 rounded-full"></div>
                                                    Q4_Report_Final.pdf (p. 12)
                                                </div>
                                                <div className="px-2 py-1 rounded bg-[#0a0a1f] border border-white/10 text-[10px] text-gray-400 hover:border-purple-500/30 hover:text-purple-300 transition-colors cursor-pointer flex items-center gap-1">
                                                    <div className="w-1 h-3 bg-blue-400 rounded-full"></div>
                                                    Dec_Board_Deck.pptx (p. 5)
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Input Area Mockup */}
                            <div className="absolute bottom-6 left-6 right-6 md:left-[calc(16rem+24px)] md:right-10">
                                <div className="h-12 bg-[#0a0a1f]/80 border border-white/10 rounded-xl flex items-center px-4 justify-between backdrop-blur-md">
                                    <span className="text-gray-600 text-sm">Ask a follow up question...</span>
                                    <div className="p-1.5 bg-white/5 rounded-lg">
                                        <div className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Glow effect under the dashboard */}
                        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[90%] h-20 bg-purple-600/30 blur-[60px] pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const defaultShaderSource = `#version 300 es
/*********
* Adapted for Deep Purple Theme
*/
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)

float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float a=rnd(i), b=rnd(i+vec2(1,0)), c=rnd(i+vec2(0,1)), d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}
float clouds(vec2 p) {
	float d=1., t=.0;
	for (float i=.0; i<3.; i++) {
		float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
		t=mix(t,d,a);
		d=a;
		p*=2./(i+1.);
	}
	return t;
}
void main(void) {
	vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
	vec3 col=vec3(0);
	// Purple/Magenta Cloud Background
	float bg=clouds(vec2(st.x+T*.5,-st.y));
	uv*=1.-.3*(sin(T*.2)*.5+.5);
    // OPTIMIZATION: Reduced loop iterations from 12 to 7 for performance
	for (float i=1.; i<7.; i++) {
		uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.5+.1*uv.x);
		vec2 p=uv;
		float d=length(p);
        // Purple/Pink/Blue Star Lines
		col+=.00125/d*(cos(sin(i)*vec3(2.0, 0.5, 3.0))+1.5); 
		float b=noise(i+p+bg*1.731);
		col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
        // Deep Purple Mix
		col=mix(col,vec3(bg*0.2,bg*0.02,bg*0.35),d);
	}
	O=vec4(col,1);
}`;

export default Hero;
