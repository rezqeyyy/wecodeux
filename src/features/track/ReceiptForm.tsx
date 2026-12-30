'use client';
import { useEffect, useState, useTransition, type FormEvent } from 'react';
import { sendReceipt } from './actions';
import { isTooBig, shrinkImage } from './shrink-image';

/** Lets the customer send proof of payment. An admin still has to approve it. */
export function ReceiptForm({ orderRef }: { orderRef: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [sending, startSending] = useTransition();

  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  const choose = (chosen: File | undefined) => {
    if (!chosen) return;
    setFile(chosen);
    setPreview(chosen.type.startsWith('image/') ? URL.createObjectURL(chosen) : '');
    setError('');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!file) return setError('Choose a photo, screenshot or PDF of your receipt first.');
    startSending(async () => {
      const ready = await shrinkImage(file);
      if (isTooBig(ready)) return setError('This file is over 4 MB. Send a smaller one or a screenshot.');
      const form = new FormData();
      form.set('ref', orderRef);
      form.set('receipt', ready);
      try {
        setError((await sendReceipt(form)).error ?? '');
      } catch {
        setError('That didn’t go through. Check your connection and try again.');
      }
    });
  };

  return (
    <form className="receipt" onSubmit={submit}>
      <label
        className="drop"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          choose(event.dataTransfer.files[0]);
        }}
      >
        {/* A blob from the visitor's own device, so there is nothing for next/image to optimise. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview && <img src={preview} alt="" />}
        <span>
          <b>{file ? file.name : 'Upload your receipt'}</b>
          <span className="muted">{file ? 'Choose another file' : 'Photo, screenshot or PDF'}</span>
        </span>
        <input
          type="file"
          accept="image/*,application/pdf"
          onChange={(event) => choose(event.target.files?.[0])}
        />
      </label>
      <button className="btn" disabled={sending}>
        {sending ? 'Sending' : 'Send receipt'}
      </button>
      <p className="msg bad" role="alert">
        {error}
      </p>
    </form>
  );
}
