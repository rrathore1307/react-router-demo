import { DevTool } from "@hookform/devtools";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { use, useEffect } from "react";
// import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";

type FormValues = {
  username: string
  email: string
  channel: string
  socialLinks: {
    twitter: string
    facebook: string
  },
  phoneNumbers: string[],
  pNumber: {phoneNumber: string}[],
  age: number,
  dob: Date
}

const schema:any = z.object({
    username: z.string().nonempty("Username is required."),
    email: z.string().nonempty("Email is required").email("Invalid email address").refine((value) => !value.includes("example.com"), {
        message: "example.com email addresses are not allowed"
    }),
    channel: z.string().nonempty("Channel name is required").regex(/^[a-zA-Z0-9_-]+$/, "Channel name can only contain letters, numbers, underscores and dashes"),
    socialLinks: z.object({
        twitter: z.string().regex(/^(https?:\/\/)?(www\.)?twitter\.com\/[a-zA-Z0-9_]+$/, "twitter link is not valid").optional(),
        facebook: z.string().regex(/^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9_]+$/, "Invalid facebook link").optional()
    }),
    phoneNumbers: z.array(z.string().nonempty("Phone numbers are required").regex(/^\d{10}$/, "Invalid phone number")).min(2, "At least two phone numbers are required"),
    pNumber: z.array(z.object({
        phoneNumber: z.string().nonempty("Phone numbers are required").regex(/^\d{10}$/, "Invalid phone number")
    })),
    age: z.number().min(18, "Age must be at least 18").max(100, "Age must be less than 100"),
    dob: z.date()
})


export const YoutubeForm = () => {
    const form = useForm<FormValues>({mode:"all",
        resolver: zodResolver(schema),

    });

    const {register, handleSubmit, formState, watch, reset} = form;

    const { fields, append, remove } = useFieldArray({
    name: "pNumber",
    control: form.control
})

useEffect(() => {
    const subscription = watch((value, { name, type }) => {
        console.log(value, name, type);
    });
    return () => subscription.unsubscribe();
}, [watch]);


    const {errors} = formState;
    const onSubmit = (data: FormValues) => {
        console.log("Form submitted", data);
    }

    

    // setCount(count+1);
    console.log("YoutubeForm rendered");
    return (
        <div>
            <h2>YoutubeForm</h2>
            <form className="youtube-form" onSubmit={handleSubmit(onSubmit)}>
                {/* username, email channel name */}
                <div className="form-control">

                    <label htmlFor="username" className="label-text">Username</label>
                    <input type="text" id="username" {...register("username")} />
                    <p className="error">{errors.username?.message}</p>
                </div>
                <div className="form-control">
                <label htmlFor="email" className="label-text">Email</label>
                <input type="email" id="email" {...register("email",{
                    pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Invalid email address"
                    },
                    validate:{
                        blackListedEmail: (value) => {
                            return (value !== '' && !value.includes("example.com")) || "example.com email addresses are not allowed"
                    }
                }}
                )} />
                <p className="error">{errors.email?.message}</p>
                </div>
                <div className="form-control">
                    <label htmlFor="channel" className="label-text">Channel Name</label>
                    <input type="text" id="channel" {...register("channel", {
                        required:{
                            value: true,
                            message: "Channel name is required"
                        },
                        pattern: {
                            value: /^[a-zA-Z0-9_-]+$/,
                            message: "Channel name can only contain letters, numbers, underscores and dashes"
                        }
                    })} />
                    <p className="error">{errors.channel?.message}</p>
                </div>
                <div className="form-control">
                    <label htmlFor="twitter" className="label-text">Twitter link</label>
                    <input type="text" id="twitter" {...register("socialLinks.twitter", {
                        pattern: {
                            value: /^(https?:\/\/)?(www\.)?twitter\.com\/[a-zA-Z0-9_]+$/,
                            message: "twitter link is not valid"
                        }
                    })} />
                    <p className="error">{errors.socialLinks?.twitter?.message}</p>
                </div>
                <div className="form-control">
                    <label htmlFor="facebook" className="label-text">facebook Link</label>
                    <input type="text" id="facebook" {...register("socialLinks.facebook", {
                        pattern: {
                            value: /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9_]+$/,
                            message: "Invalid facebook link"
                        }
                    })} />
                    <p className="error">{errors.socialLinks?.facebook?.message}</p>
                </div>
                <div className="form-control">
                    <label htmlFor="phoneNumbers" className="label-text">Primary Phone Numbers</label>
                    <input type="text" id="phoneNumbers" {...register("phoneNumbers.0", {
                        
                        required:{
                            value: true,
                            message: "Phone numbers are required",

                        },
                        pattern: {
                            value: /^\d{10}$/,
                            message: "Invalid phone number"
                        }
                    })} />
                    <p className="error">{errors.phoneNumbers?.[0]?.message}</p>
                </div>

                <div className="form-control">
                    <label htmlFor="phoneNumbers" className="label-text">Secondary Phone Numbers</label>
                    <input type="text" id="phoneNumbers" {...register("phoneNumbers.1", {
                        required:{
                            value: true,
                            message: "Phone numbers are required"
                        },
                        pattern: {
                            value: /^\d{10}$/,
                            message: "Invalid phone number"
                        }
                    })} />
                    <p className="error">{errors.phoneNumbers?.[1]?.message}</p>
                </div>

                {fields.map((field, index) => (
                    <div key={field.id} className="form-control">
                        <label htmlFor={`pNumber.${index}.phoneNumber`} className="label-text">Phone Number {index + 1}</label>
                        <input type="text" id={`pNumber.${index}.phoneNumber`} {...register(`pNumber.${index}.phoneNumber`, {
                            required:{
                                value: true,
                                message: "Phone numbers are required"
                            },
                            pattern: {
                                value: /^\d{10}$/,
                                message: "Invalid phone number"
                            }
                        })} />
                        <p className="error">{errors.pNumber?.[index]?.phoneNumber?.message}</p>
                        {index>0 &&
                        <button type="button" onClick={() => remove(index)}>Remove</button>
                        }
                    </div>
                ))}

                <div className="form-control">
                    <label htmlFor="age" className="label-text">Age</label>
                    <input type="number" id="age" {...register("age", {
                        valueAsNumber: true,
                        required:{
                            value: true,
                            message: "Age is required"
                        }
                    })} />
                    <p className="error">{errors.age?.message}</p>
                </div>

                <div className="form-control">
                    <label htmlFor="dob" className="label-text">DOB</label>
                    <input type="date" id="dob" {...register("dob", {
                        valueAsDate: true,
                        required:{
                            value: true,
                            message: "DOB is required"
                        }
                    })} />
                    <p className="error">{errors.dob?.message}</p>
                </div>

                <button type="button" onClick={() => append({ phoneNumber: "" })}>Add Phone Number</button>

                <button type="submit" disabled={!formState.isValid}>Submit</button>
                <button type="button" onClick={() => reset()}>Reset</button>

            </form>
            <DevTool control={form.control} />
        </div>
    )
}