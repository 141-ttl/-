import Button from '../components/shared/Button'

export default function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-6 pt-32 pb-20 text-center">
      <p className="font-mono text-accent text-sm mb-4">404</p>
      <h1 className="font-serif text-4xl font-bold text-text-primary mb-4">
        页面不存在
      </h1>
      <p className="text-text-secondary mb-8">
        你访问的页面可能已被移除或地址有误。
      </p>
      <Button to="/" variant="primary">
        返回首页
      </Button>
    </div>
  )
}
