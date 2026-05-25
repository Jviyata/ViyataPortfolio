import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from '@/hooks/use-toast';
import { validateEmail } from '@/lib/utils';
import { FormData } from '@/lib/types';
import { Linkedin, FileText, ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';

const ease = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease },
  };
}

const formSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: z.string().min(1, { message: 'Email is required' }).refine(validateEmail, {
    message: 'Please enter a valid email address',
  }),
  subject: z.string().optional(),
  message: z.string().min(1, { message: 'Message is required' }),
});

const inputClass =
  'w-full px-0 py-3 bg-transparent border-0 border-b border-[#E8E4DC] text-[#111110] font-sans font-light text-sm placeholder:text-[#6B6A66] focus:outline-none focus:border-[#111110] transition-colors duration-300 rounded-none';

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  async function onSubmit(data: FormData) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, createdAt: new Date().toISOString() }),
      });
      if (response.ok) {
        toast({ title: 'Message sent.', description: "I'll get back to you soon." });
        form.reset();
      } else throw new Error();
    } catch {
      toast({ title: 'Error sending message', description: 'Please try again or email me directly.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="px-6 md:px-12 lg:px-16 py-28" style={{ background: '#FAF9F7' }}>
      <div className="max-w-[1280px] mx-auto">

        {/* Section label */}
        <motion.p {...fadeUp(0)} className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#6B6A66] mb-12">
          Contact
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — email + links */}
          <div>
            <motion.div {...fadeUp(0.08)}>
              <p className="font-sans text-sm font-light text-[#6B6A66] mb-3">Available for opportunities</p>
              <a
                href="mailto:viyataruta@gmail.com"
                className="block font-serif text-3xl md:text-4xl font-bold text-[#111110] hover:text-[hsl(80,15%,40%)] transition-colors duration-300 leading-tight mb-8 group"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                viyataruta@gmail.com
                <ArrowUpRight className="inline-block w-7 h-7 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.14)} className="flex gap-3 flex-wrap">
              <a
                href="https://linkedin.com/in/viyata-ruta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium px-5 py-2.5 border border-[#111110] text-[#111110] hover:bg-[#111110] hover:text-[#FAF9F7] transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <Link href="/resume">
                <span className="inline-flex items-center gap-2 font-sans text-sm font-medium px-5 py-2.5 border border-[#E8E4DC] text-[#6B6A66] hover:border-[#111110] hover:text-[#111110] transition-all duration-300 cursor-pointer">
                  <FileText className="w-4 h-4" />
                  Resume
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div {...fadeUp(0.18)}>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66]">Name</FormLabel>
                        <FormControl>
                          <Input {...field} className={inputClass} placeholder="Your name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66]">Email</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" className={inputClass} placeholder="your@email.com" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#6B6A66]">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={5}
                          className={`${inputClass} resize-none`}
                          placeholder="Tell me about your project..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="font-sans px-8 py-3 bg-[#111110] text-[#FAF9F7] text-sm font-medium tracking-wide hover:opacity-80 transition-opacity duration-300 h-auto"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>

        {/* Editorial closing statement */}
        <motion.div
          {...fadeUp(0.3)}
          className="mt-24 pt-12 border-t border-[#E8E4DC]"
        >
          <p
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#111110] leading-tight max-w-2xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Good design begins<br />
            <em className="italic" style={{ color: "hsl(80,15%,40%)" }}>with a conversation.</em>
          </p>
        </motion.div>

      </div>
    </section>
  );
}
