
"use client"

import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Banknote, FileUp, IndianRupee, Info, PlusCircle, Trash2, UserCheck } from 'lucide-react';

const serviceSchema = z.object({
    name: z.string().min(3, 'Service name is required.'),
    price: z.coerce.number().min(0, 'Price must be a positive number.'),
    description: z.string().min(10, 'Please provide a brief description.'),
});

const panditRegistrationSchema = z.object({
  experience: z.coerce.number().min(0, 'Experience must be a positive number.'),
  specializations: z.string().min(1, 'Please list at least one specialization.').transform(val => val.split(',').map(s => s.trim())),
  languages: z.string().min(1, 'Please list at least one language.').transform(val => val.split(',').map(s => s.trim())),
  description: z.string().min(50, 'Please provide a detailed description of at least 50 characters.'),
  services: z.array(serviceSchema).min(1, 'Please add at least one service.'),
});

type PanditRegistrationForm = z.infer<typeof panditRegistrationSchema>;

export default function RegisterPanditPage() {
  const form = useForm<PanditRegistrationForm>({
    resolver: zodResolver(panditRegistrationSchema),
    defaultValues: {
      experience: 0,
      specializations: [],
      languages: [],
      description: '',
      services: [{ name: '', price: 0, description: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "services",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (values: PanditRegistrationForm) => {
    setIsSubmitting(true);
    console.log(values);
    // Here you would typically send the data to your backend API
    // For now, we'll just log it and simulate a submission.
    setTimeout(() => {
        setIsSubmitting(false);
        alert('Registration submitted successfully! (Check console for data)');
        form.reset();
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                <div className="flex items-center gap-4">
                    <UserCheck className="w-10 h-10 text-primary" />
                    <div>
                        <CardTitle className="text-3xl font-headline">Pandit Registration</CardTitle>
                        <CardDescription className="text-lg">
                        Complete your profile to join our platform and connect with devotees.
                        </CardDescription>
                    </div>
                 </div>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            
                            <fieldset className="p-4 border rounded-lg">
                                <legend className="px-2 font-headline text-lg">Professional Details</legend>
                                <div className="space-y-4 pt-4">
                                    <FormField
                                        control={form.control}
                                        name="experience"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Years of Experience</FormLabel>
                                            <FormControl>
                                                <Input type="number" placeholder="e.g., 15" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="specializations"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Specializations</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Wedding Ceremonies, Vastu Shastra" {...field} onChange={e => field.onChange(e.target.value)} />
                                            </FormControl>
                                            <FormDescription>Separate specializations with a comma.</FormDescription>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="languages"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>Languages Spoken</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Hindi, English, Sanskrit" {...field} onChange={e => field.onChange(e.target.value)} />
                                            </FormControl>
                                            <FormDescription>Separate languages with a comma.</FormDescription>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </fieldset>

                            <fieldset className="p-4 border rounded-lg">
                                <legend className="px-2 font-headline text-lg">Profile Information</legend>
                                <div className="space-y-4 pt-4">
                                     <FormField
                                        control={form.control}
                                        name="description"
                                        render={({ field }) => (
                                            <FormItem>
                                            <FormLabel>About You (Public Profile)</FormLabel>
                                            <FormControl>
                                                <Textarea rows={5} placeholder="Tell devotees about your background, experience, and approach to rituals..." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormItem>
                                        <FormLabel>Profile Photos</FormLabel>
                                        <FormControl>
                                            <div className="flex items-center justify-center w-full">
                                                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary">
                                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                        <FileUp className="w-8 h-8 mb-2 text-muted-foreground" />
                                                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                                        <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP (MAX. 5MB)</p>
                                                    </div>
                                                    <Input id="dropzone-file" type="file" className="hidden" multiple />
                                                </label>
                                            </div> 
                                        </FormControl>
                                        <FormDescription>Upload up to 5 high-quality images.</FormDescription>
                                    </FormItem>
                                </div>
                            </fieldset>
                            
                            <fieldset className="p-4 border rounded-lg">
                                <legend className="px-2 font-headline text-lg">Services Offered</legend>
                                <div className="space-y-6 pt-4">
                                {fields.map((item, index) => (
                                    <div key={item.id} className="p-4 rounded-md bg-secondary/30 relative">
                                        <FormField
                                            control={form.control}
                                            name={`services.${index}.name`}
                                            render={({ field }) => (
                                                <FormItem>
                                                <FormLabel>Service Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g., Griha Pravesh Puja" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                         <FormField
                                            control={form.control}
                                            name={`services.${index}.price`}
                                            render={({ field }) => (
                                                <FormItem className="mt-4">
                                                <FormLabel>Price (in ₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="e.g., 7500" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name={`services.${index}.description`}
                                            render={({ field }) => (
                                                <FormItem className="mt-4">
                                                <FormLabel>Service Description</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="Briefly describe what this service includes." {...field} />
                                                </FormControl>
                                                <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                         {fields.length > 1 && (
                                            <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 right-2"
                                            onClick={() => remove(index)}
                                            >
                                            <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                ))}
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => append({ name: '', price: 0, description: '' })}
                                >
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Add Another Service
                                </Button>
                                </div>
                            </fieldset>

                            <Button type="submit" size="lg" disabled={isSubmitting}>
                                {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
            <Card className="bg-secondary/30 border-primary/50">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Banknote className="w-6 h-6 text-primary" />
                        Verification Fee
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-center text-5xl font-bold font-headline text-primary">
                        <IndianRupee className="h-10 w-10" />500
                    </div>
                    <Alert variant="default" className="bg-background">
                         <Info className="h-4 w-4" />
                        <AlertTitle>One-Time & Non-Refundable</AlertTitle>
                        <AlertDescription>
                            To maintain the authenticity and quality of our platform, a one-time verification fee is required. This helps us cover the costs of verifying your credentials and creating your professional profile.
                        </AlertDescription>
                    </Alert>
                     <Button className="w-full" size="lg">Proceed to Payment</Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
