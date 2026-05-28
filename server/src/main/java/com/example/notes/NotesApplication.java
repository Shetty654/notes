package com.example.notes;

import ch.qos.logback.classic.Logger;
import ch.qos.logback.classic.LoggerContext;
import ch.qos.logback.classic.spi.ILoggingEvent;
import com.example.notes.logging.BufferingAppenderWrapper;
import com.example.notes.logging.LogbackCustomAppender;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ConfigurableApplicationContext;

@SpringBootApplication
public class NotesApplication {

	public static void main(String[] args) {
		ConfigurableApplicationContext context = SpringApplication.run(NotesApplication.class, args);
		context.start();
		addCustomAppender(context, (LoggerContext) LoggerFactory.getILoggerFactory());
	}

	private static void addCustomAppender(ConfigurableApplicationContext context, LoggerContext loggerContext) {
		LogbackCustomAppender customAppender = context.getBean(LogbackCustomAppender.class);
		Logger rootLogger = loggerContext.getLogger(Logger.ROOT_LOGGER_NAME);
		BufferingAppenderWrapper<ILoggingEvent> delegate =
				(BufferingAppenderWrapper<ILoggingEvent>) rootLogger.getAppender("DELEGATE");
		delegate.setDelegateAndReplayBuffer(customAppender);
	}
}