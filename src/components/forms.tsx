"use client";

import { useActionState } from "react";
import { login, register } from "@/server/auth-actions";
import { updateProfile, changePassword } from "@/server/account-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveStart } from "@/server/start-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import type { FormState } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a margin"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} />
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function StartForm({
  start,
  owners,
  canAssign,
  defaultOwnerId,
  defaultDate,
  surface,
}: {
  start?: { id: string; startedOn: string; note: string; userId: string };
  owners: Array<{ id: string; name: string; email: string }>;
  canAssign: boolean;
  defaultOwnerId: string;
  defaultDate: string;
  surface: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveStart, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {start ? <input type="hidden" name="id" value={start.id} /> : null}
      <input type="hidden" name="surface" value={surface} />
      <label>
        Start date
        <input name="startedOn" type="date" required defaultValue={start?.startedOn || defaultDate} />
      </label>
      <label>
        Note <span className="muted">(optional)</span>
        <textarea name="note" defaultValue={start?.note || ""} maxLength={500} placeholder="A reminder about the day. Leave blank if you have nothing to add." />
      </label>
      {canAssign ? (
        <label>
          Person
          <select name="ownerId" defaultValue={start?.userId || defaultOwnerId}>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>
                {owner.name} ({owner.email})
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="ownerId" value={defaultOwnerId} />
      )}
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Saving…" : start ? "Save start date" : "Log start date"}
      </button>
    </form>
  );
}

export function ProfileForm({
  name,
  phone,
  address,
  notifyOnEstimate,
}: {
  name: string;
  phone: string;
  address: string;
  notifyOnEstimate: boolean;
}) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <label className="check-list">
        <span>
          <input type="checkbox" name="notifyOnEstimate" defaultChecked={notifyOnEstimate} /> Notice me when a next-window
          estimate is filed
        </span>
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnEstimate: boolean;
  };
  roles: Array<{ id: string; name: string }>;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <div className="inline-fields">
        <label>
          Name
          <input name="name" defaultValue={user?.name || ""} required minLength={2} />
        </label>
        <label>
          Email
          <input name="email" type="email" defaultValue={user?.email || ""} required />
        </label>
      </div>
      <div className="inline-fields">
        <label>
          Phone
          <input name="phone" defaultValue={user?.phone || ""} />
        </label>
        <label>
          Address
          <input name="address" defaultValue={user?.address || ""} />
        </label>
      </div>
      <label>
        Role
        <select name="roleId" defaultValue={user?.roleId || roles[0]?.id}>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {user ? "Replacement password (leave blank to keep the current one)" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <label>
        <span>
          <input type="checkbox" name="active" defaultChecked={user ? user.active : true} /> Active account
        </span>
      </label>
      <label>
        <span>
          <input type="checkbox" name="notifyOnEstimate" defaultChecked={user ? user.notifyOnEstimate : true} /> Notify when
          an estimate is filed
        </span>
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Saving…" : user ? "Save account" : "Create account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} placeholder="Filled from the title if left blank" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author name
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label>
        <span>
          <input type="checkbox" name="published" defaultChecked={post?.published ?? false} /> Published
        </span>
      </label>
      <button className="btn btn-rose" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
