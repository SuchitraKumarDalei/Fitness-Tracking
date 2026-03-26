package com.example.activityservice.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMqConfig {

    public static final String EXCHANGE = "fitness.exchange";
    public static final String QUEUE = "activity.queue";
    public static final String ROUTING_KEY = "activity.tracking";

    @Bean
    public DirectExchange fitnessExchange() {
        return new DirectExchange(EXCHANGE, true, false);
    }

    @Bean
    public Queue activityQueue() {
        return new Queue(QUEUE, true);
    }

    @Bean
    public Binding activityBinding() {
        return BindingBuilder
                .bind(activityQueue())
                .to(fitnessExchange())
                .with(ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new JacksonJsonMessageConverter();
    }

    @Bean
    public RabbitTemplate rabbitTemplate(
            org.springframework.amqp.rabbit.connection.ConnectionFactory connectionFactory) {

        RabbitTemplate rabbitTemplate = new RabbitTemplate(connectionFactory);
        rabbitTemplate.setMessageConverter(jsonMessageConverter());
        rabbitTemplate.setMandatory(true);

        rabbitTemplate.setConfirmCallback((correlationData, ack, cause) -> {
            if (ack) {
                System.out.println("✅ Message reached EXCHANGE");
            } else {
                System.out.println("❌ Message NOT reached exchange: " + cause);
            }
        });

        rabbitTemplate.setReturnsCallback(returned -> {
            System.out.println("❌ Message NOT routed to queue");
            System.out.println("Exchange: " + returned.getExchange());
            System.out.println("RoutingKey: " + returned.getRoutingKey());
            System.out.println("ReplyText: " + returned.getReplyText());
        });

        return rabbitTemplate;
    }
}
