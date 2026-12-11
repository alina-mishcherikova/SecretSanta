type Props = { home?: boolean }

export default function Background({ home }: Props) {
  return <div className={`screen-background${home ? ' screen-background--home' : ''}`} aria-hidden="true" />
}
