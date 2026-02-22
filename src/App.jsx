import { useMemo, useState } from 'react'
import {
  Layout,
  Typography,
  Input,
  Button,
  List,
  Checkbox,
  Tag,
  Card,
  Select,
  Space,
  Empty,
  Image,
} from 'antd'
import {
  PlusOutlined,
  DeleteOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons'
import useAppStore from './store/useAppStore'
import './App.css'

const { Header, Content } = Layout
const { Title, Text } = Typography
const { Option } = Select

function App() {
  const [todoText, setTodoText] = useState('')

  const {
    todos,
    products,
    categories,
    selectedCategoryId,
    addTodo,
    toggleTodo,
    removeTodo,
    setCategory,
  } = useAppStore()

  const filteredProducts = useMemo(() => {
    if (!products?.length) return []
    if (selectedCategoryId === null) {
      return products
    }
    return products.filter((p) => p.categoryId === selectedCategoryId)
  }, [products, selectedCategoryId])

  const getCategoryTitle = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId)
    return category ? category.title : ''
  }

  const handleAddTodo = () => {
    const value = todoText.trim()
    if (!value) return
    addTodo(value)
    setTodoText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="app-header-inner">
          <div className="app-header-title">
            <ShoppingCartOutlined className="app-header-icon" />
            <Title level={3} style={{ margin: 0 }}>
              Список дел и продукты
            </Title>
          </div>
          <Text className="app-header-subtitle"></Text>
        </div>
      </Header>
      <Content className="app-content">
        <div className="app-grid">
          <section className="app-section">
            <header className="section-header">
              <Title level={4} style={{ margin: 0 }}>
                Мои задачи
              </Title>
              <Text type="secondary">Следите за покупками и делами</Text>
            </header>

            <div className="todo-input-row">
              <Input
                placeholder="Добавить задачу (например, Купить фрукты)"
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                onKeyDown={handleKeyDown}
                allowClear
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddTodo}
              >
                Добавить
              </Button>
            </div>

            <div className="todo-list-wrapper">
              {todos.length === 0 ? (
                <Empty description="Пока нет задач" />
              ) : (
                <List
                  dataSource={todos}
                  bordered
                  itemLayout="horizontal"
                  renderItem={(todo) => (
                    <List.Item
                      actions={[
                        <Button
                          key="delete"
                          danger
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => removeTodo(todo.id)}
                        />,
                      ]}
                    >
                      <Space align="center">
                        <Checkbox
                          checked={todo.completed}
                          onChange={() => toggleTodo(todo.id)}
                        />
                        <Text delete={todo.completed}>{todo.text}</Text>
                      </Space>
                    </List.Item>
                  )}
                />
              )}
            </div>
          </section>

          <section className="app-section">
            <header className="section-header">
              <Title level={4} style={{ margin: 0 }}>
                Карточки продуктов
              </Title>
              <Text type="secondary">
                Статичный список товаров с фильтром по категориям
              </Text>
            </header>

            <div className="products-filters">
              <Text strong>Категория:</Text>
              <Select
                value={selectedCategoryId}
                onChange={setCategory}
                placeholder="Все категории"
                style={{ minWidth: 200 }}
                allowClear
              >
                {categories.map((cat) => (
                  <Option key={cat.id} value={cat.id}>
                    {cat.title}
                  </Option>
                ))}
              </Select>
            </div>

            {filteredProducts.length === 0 ? (
              <Empty description="Нет товаров для выбранной категории" />
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="product-card"
                    cover={
                      <Image
                        src={product.image}
                        alt={product.title}
                        preview={false}
                        style={{ width: '100%', height: 180, objectFit: 'cover' }}
                      />
                    }
                    actions={[
                      <Button type="primary" block>
                        Добавить в корзину
                      </Button>,
                    ]}
                  >
                    <Card.Meta
                      title={
                        <Space>
                          <Text strong>{product.title}</Text>
                          <Tag color="blue">{getCategoryTitle(product.categoryId)}</Tag>
                        </Space>
                      }
                      description={
                        <Space direction="vertical" size={8} style={{ width: '100%' }}>
                          <Text type="secondary">{product.description}</Text>
                          <Space size={12}>
                            <Text strong style={{ fontSize: '16px' }}>
                              ${product.price}
                            </Text>
                            <Tag color={product.inStock ? 'green' : 'red'}>
                              {product.inStock ? 'В наличии' : 'Нет в наличии'}
                            </Tag>
                          </Space>
                        </Space>
                      }
                    />
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      </Content>
    </Layout>
  )
}

export default App
