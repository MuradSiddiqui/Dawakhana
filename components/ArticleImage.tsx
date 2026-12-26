'use client';
import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import type { BlogPost } from '../lib/notion';
import { articleImagePath } from '../lib/site';

type Props = Omit<ImageProps, 'src'> & { post: BlogPost };

/** Article photo, resized for the visitor's screen. Falls back to the original if resizing fails. */
export default function ArticleImage({ post, alt, ...props }: Props) {
	const [failed, setFailed] = useState(false);
	return failed
		? <Image {...props} alt={alt} src={articleImagePath(post)} unoptimized />
		: <Image {...props} alt={alt} src={articleImagePath(post)} onError={() => setFailed(true)} />;
}
